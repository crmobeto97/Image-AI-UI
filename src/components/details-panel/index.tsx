"use client";

import { useEffect, useState } from "react";
import { InfoIcon } from "@/components/icons";
import type { ImageFile } from "@/types/image";
import { formatDateTime, formatSize } from "@/utils/format";

interface Props {
  file: ImageFile | null;
  loadPreview: (file: ImageFile) => Promise<Blob>;
}

function Field({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="text-[11px] text-muted">{label}</dt>
      <dd className="break-all text-base">{value}</dd>
    </div>
  );
}

export default function DetailsPanel({ file, loadPreview }: Props) {
  // Preview is tied to the file it was loaded for, so a stale one never shows for another file.
  const [preview, setPreview] = useState<{ file: ImageFile; url: string } | null>(null);
  const previewUrl = preview && preview.file === file ? preview.url : null;

  useEffect(() => {
    if (!file) return;
    let url: string | null = null;
    let cancelled = false;
    loadPreview(file)
      .then((blob) => {
        if (cancelled) return;
        url = URL.createObjectURL(blob);
        setPreview({ file, url });
      })
      .catch(() => undefined);
    return () => {
      cancelled = true;
      if (url) URL.revokeObjectURL(url);
    };
  }, [file, loadPreview]);

  return (
    <aside aria-labelledby="details-title" className="rounded-[10px] bg-white px-4 pb-8 pt-8">
      <div className="mb-3 flex items-center justify-between">
        <h2 id="details-title" className="text-base font-bold text-muted">Detalles</h2>
        <InfoIcon size={22} className="text-ink" />
      </div>
      {file ? (
        <>
          <dl className="flex flex-col gap-1.5">
            <Field label="Nombre" value={file.original_name} />
            <Field label="Tipo" value={file.type} />
            <Field label="Tamaño" value={formatSize(file.size)} />
            <Field label="Creado" value="Anónimo" />
            <Field label="Fecha creación" value={formatDateTime(file.created_at)} />
            <Field label="Estado" value={file.processed ? "Procesada" : "Original"} />
          </dl>
          {previewUrl && (
            // eslint-disable-next-line @next/next/no-img-element -- blob URL preview
            <img src={previewUrl} alt={`Vista previa de ${file.original_name}`} className="mt-6 max-h-48 w-full rounded-md object-contain" />
          )}
        </>
      ) : (
        <p className="text-sm text-muted">Selecciona un archivo para ver sus detalles.</p>
      )}
    </aside>
  );
}
