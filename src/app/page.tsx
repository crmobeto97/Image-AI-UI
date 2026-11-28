"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useCallback, useEffect, useMemo, useState } from "react";
import { ImagesAPI } from "@/apis/APIImages";
import DetailsPanel from "@/components/details-panel";
import FileGrid from "@/components/file-grid";
import FileTable from "@/components/file-table";
import Toolbar from "@/components/toolbar";
import Button from "@/components/ui/Button";
import Modal from "@/components/ui/Modal";
import Upload from "@/components/upload";
import { useSessionToken } from "@/hooks/useSessionToken";
import { fileKey, type ImageFile, type SortState, type ViewMode } from "@/types/image";

const collator = new Intl.Collator("es", { sensitivity: "base", numeric: true });

function sortFiles(files: ImageFile[], sort: SortState): ImageFile[] {
  const sign = sort.direction === "asc" ? 1 : -1;
  return [...files].sort((a, b) =>
    sort.field === "name"
      ? sign * collator.compare(a.original_name, b.original_name)
      : sign * (new Date(a.created_at).getTime() - new Date(b.created_at).getTime()),
  );
}

export default function Home() {
  const token = useSessionToken();
  const queryClient = useQueryClient();

  const [search, setSearch] = useState("");
  const [sort, setSort] = useState<SortState>({ field: "date", direction: "desc" });
  const [view, setView] = useState<ViewMode>("grid");
  const [uploadOpen, setUploadOpen] = useState(false);
  const [selectedKey, setSelectedKey] = useState<string | null>(null);
  const [checked, setChecked] = useState<Set<string>>(new Set());
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [notice, setNotice] = useState<{ kind: "error" | "info"; text: string } | null>(null);

  const queryKey = useMemo(() => ["images", token], [token]);
  const { data: files = [], isLoading, isError } = useQuery({
    queryKey,
    enabled: !!token,
    queryFn: () => ImagesAPI.list(token as string),
  });
  const refresh = useCallback(() => queryClient.invalidateQueries({ queryKey }), [queryClient, queryKey]);

  const visibleFiles = useMemo(() => {
    const term = search.trim().toLocaleLowerCase("es");
    const filtered = term ? files.filter((file) => file.original_name.toLocaleLowerCase("es").includes(term)) : files;
    return sortFiles(filtered, sort);
  }, [files, search, sort]);

  const selectedFile = useMemo(() => files.find((file) => fileKey(file) === selectedKey) ?? null, [files, selectedKey]);

  // Drop selections that are no longer visible (deleted, refreshed or filtered out by search),
  // so download/delete never act on a file the user cannot see.
  useEffect(() => {
    const keys = new Set(visibleFiles.map(fileKey));
    setChecked((previous) => {
      const next = new Set([...previous].filter((key) => keys.has(key)));
      return next.size === previous.size ? previous : next;
    });
    if (selectedKey && !keys.has(selectedKey)) setSelectedKey(null);
  }, [visibleFiles, selectedKey]);

  useEffect(() => {
    if (!notice) return;
    const timer = window.setTimeout(() => setNotice(null), 5000);
    return () => window.clearTimeout(timer);
  }, [notice]);

  const deleteTargets = useMemo(() => {
    if (checked.size > 0) return files.filter((file) => checked.has(fileKey(file)));
    return selectedFile ? [selectedFile] : [];
  }, [checked, files, selectedFile]);

  const processMutation = useMutation({
    mutationFn: () => ImagesAPI.process(token as string),
    onSuccess: () => {
      setNotice({ kind: "info", text: "Imágenes procesadas." });
      refresh();
    },
    onError: () => setNotice({ kind: "error", text: "No se pudieron procesar las imágenes." }),
  });

  const deleteMutation = useMutation({
    mutationFn: async (targets: ImageFile[]) => {
      const results = await Promise.allSettled(targets.map((file) => ImagesAPI.deleteFile(token as string, file)));
      return results.filter((result) => result.status === "rejected").length;
    },
    onSuccess: (failed) => {
      if (failed > 0) setNotice({ kind: "error", text: `No se pudieron eliminar ${failed} archivo(s).` });
      setChecked(new Set());
      setConfirmDelete(false);
      refresh();
    },
    onError: () => {
      setConfirmDelete(false);
      setNotice({ kind: "error", text: "No se pudieron eliminar los archivos." });
    },
  });

  const loadPreview = useCallback((file: ImageFile) => ImagesAPI.getFile(token as string, file), [token]);

  const handleDownload = async () => {
    if (!selectedFile || !token) return;
    try {
      const blob = await ImagesAPI.getFile(token, selectedFile);
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = selectedFile.original_name;
      document.body.appendChild(link);
      link.click();
      link.remove();
      URL.revokeObjectURL(url);
    } catch {
      setNotice({ kind: "error", text: "No se pudo descargar la imagen." });
    }
  };

  const toggleChecked = (file: ImageFile, value: boolean) =>
    setChecked((previous) => {
      const next = new Set(previous);
      if (value) next.add(fileKey(file));
      else next.delete(fileKey(file));
      return next;
    });

  const toggleAll = (value: boolean) => setChecked(value ? new Set(visibleFiles.map(fileKey)) : new Set());

  const selectFile = (file: ImageFile) => setSelectedKey(fileKey(file));

  let content: React.ReactNode;
  if (!token || isLoading) {
    content = <p className="py-20 text-center text-muted">Cargando…</p>;
  } else if (isError) {
    content = <p role="alert" className="py-20 text-center text-danger">No se pudieron cargar los archivos.</p>;
  } else if (files.length === 0) {
    content = <p className="py-20 text-center text-muted">Aún no hay archivos. Usa «Subir archivo» para empezar.</p>;
  } else if (visibleFiles.length === 0) {
    content = <p className="py-20 text-center text-muted">Ningún archivo coincide con «{search}».</p>;
  } else if (view === "grid") {
    content = (
      <FileGrid
        files={visibleFiles}
        selectedKey={selectedKey}
        onSelect={selectFile}
        thumbnailUrl={(file) => ImagesAPI.fileUrl(token, file)}
      />
    );
  } else {
    content = (
      <FileTable
        files={visibleFiles}
        selectedKey={selectedKey}
        checked={checked}
        onSelect={selectFile}
        onToggle={toggleChecked}
        onToggleAll={toggleAll}
      />
    );
  }

  return (
    <>
      <Upload isOpen={uploadOpen} token={token} onClose={() => setUploadOpen(false)} onUploaded={refresh} />

      <Modal open={confirmDelete} onClose={() => setConfirmDelete(false)} labelledBy="delete-title">
        <h2 id="delete-title" className="text-center text-2xl font-bold text-[#4A4B4C]">
          {deleteTargets.length === 1 ? "¿Eliminar este archivo?" : `¿Eliminar ${deleteTargets.length} archivos?`}
        </h2>
        <ul className="mx-auto mt-4 max-h-40 overflow-y-auto text-center text-sm text-muted">
          {deleteTargets.map((file) => (
            <li key={fileKey(file)} className="truncate">{file.original_name}</li>
          ))}
        </ul>
        <div className="mt-8 flex items-center justify-between">
          <Button variant="danger-text" onClick={() => setConfirmDelete(false)}>Cancelar</Button>
          <Button onClick={() => deleteMutation.mutate(deleteTargets)} disabled={deleteMutation.isPending}>
            Eliminar
          </Button>
        </div>
      </Modal>

      <div className="flex flex-col gap-3">
        <Toolbar
          search={search}
          onSearchChange={setSearch}
          sort={sort}
          onSortChange={setSort}
          view={view}
          onViewChange={setView}
          onUpload={() => setUploadOpen(true)}
          onProcess={() => processMutation.mutate()}
          processing={processMutation.isPending}
          canProcess={!!token && files.some((file) => !file.processed)}
          onDownload={handleDownload}
          canDownload={!!selectedFile}
          onDelete={() => setConfirmDelete(true)}
          deleteCount={deleteTargets.length}
        />

        {notice && (
          <p
            role={notice.kind === "error" ? "alert" : "status"}
            className={`rounded-lg px-4 py-2 text-sm ${notice.kind === "error" ? "bg-red-50 text-danger" : "bg-white text-ink"}`}
          >
            {notice.text}
          </p>
        )}

        <div className="grid min-h-[calc(100vh-11rem)] grid-cols-1 gap-4 lg:grid-cols-[1fr_293px]">
          <section aria-label="Archivos" className="rounded-[10px] bg-white px-4 pb-8 pt-8">
            {content}
          </section>
          <DetailsPanel file={selectedFile} loadPreview={loadPreview} />
        </div>
      </div>
    </>
  );
}
