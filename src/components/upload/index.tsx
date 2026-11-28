"use client";

import axios from "axios";
import { useRef, useState } from "react";
import { ImagesAPI } from "@/apis/APIImages";
import { CloudDoneIcon, CloudUploadIcon } from "@/components/icons";
import Button from "@/components/ui/Button";
import Modal from "@/components/ui/Modal";
import type { UploadedFile } from "@/types/image";
import { formatDateTime } from "@/utils/format";

interface Props {
  isOpen: boolean;
  token: string | null;
  onClose: () => void;
  onUploaded: () => void;
}

type Step = "select" | "uploading" | "done";

const TITLE_ID = "upload-title";

/** Upload flow from Frames 656 (select) → 657–660 (progress) → 661 (summary). */
const Upload: React.FC<Props> = ({ isOpen, token, onClose, onUploaded }) => {
  const [step, setStep] = useState<Step>("select");
  const [files, setFiles] = useState<File[]>([]);
  const [progress, setProgress] = useState(0);
  const [uploaded, setUploaded] = useState<UploadedFile[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [dragging, setDragging] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const abortRef = useRef<AbortController | null>(null);

  const reset = () => {
    setStep("select");
    setFiles([]);
    setProgress(0);
    setUploaded([]);
    setError(null);
    setDragging(false);
  };

  const close = () => {
    abortRef.current?.abort();
    abortRef.current = null;
    reset();
    onClose();
  };

  const addFiles = (list: FileList | null) => {
    if (!list) return;
    const images = Array.from(list).filter((file) => file.type.startsWith("image/"));
    setFiles((previous) => [...previous, ...images]);
    setError(images.length < list.length ? "Solo se aceptan imágenes." : null);
  };

  const startUpload = async () => {
    if (!token || files.length === 0) return;
    const controller = new AbortController();
    abortRef.current = controller;
    setError(null);
    setProgress(0);
    setStep("uploading");
    try {
      const result = await ImagesAPI.upload(token, files, {
        signal: controller.signal,
        onProgress: setProgress,
      });
      const now = new Date().toISOString();
      setProgress(1);
      setUploaded(
        result.length > 0
          ? result
          : files.map((file) => ({ filename: file.name, original_name: file.name, uploaded_at: now })),
      );
      onUploaded();
    } catch (err) {
      if (axios.isCancel(err)) return;
      setStep("select");
      setError("No se pudieron cargar los archivos. Intenta de nuevo.");
    } finally {
      abortRef.current = null;
    }
  };

  const finished = uploaded.length > 0;

  return (
    <Modal open={isOpen} onClose={close} labelledBy={TITLE_ID}>
      {step === "select" && (
        <>
          <div
            onDragOver={(event) => {
              event.preventDefault();
              setDragging(true);
            }}
            onDragLeave={() => setDragging(false)}
            onDrop={(event) => {
              event.preventDefault();
              setDragging(false);
              addFiles(event.dataTransfer.files);
            }}
            className={`flex flex-col items-center rounded-2xl border-2 border-dashed px-4 py-4 transition-colors ${dragging ? "border-slate bg-white" : "border-transparent"}`}
          >
            <button
              type="button"
              onClick={() => inputRef.current?.click()}
              className="rounded-full text-[#676672] hover:text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand"
              aria-label="Seleccionar archivos"
            >
              <CloudUploadIcon size={130} strokeWidth={1.2} />
            </button>
            <h2 id={TITLE_ID} className="mt-4 text-center text-2xl font-bold text-[#4A4B4C]">
              Arrastre y suelte aquí los archivos
            </h2>
            <input
              ref={inputRef}
              type="file"
              accept="image/*"
              multiple
              className="hidden"
              onChange={(event) => {
                addFiles(event.target.files);
                event.target.value = "";
              }}
            />
            {files.length > 0 && (
              <ul className="mt-3 max-h-12 w-full overflow-y-auto text-sm">
                {files.map((file, index) => (
                  <li key={`${file.name}-${index}`} className="flex items-center justify-between gap-2 py-0.5">
                    <span className="truncate">{file.name}</span>
                    <button
                      type="button"
                      onClick={() => setFiles((previous) => previous.filter((_, i) => i !== index))}
                      className="shrink-0 text-xs text-danger hover:underline"
                      aria-label={`Quitar ${file.name}`}
                    >
                      Quitar
                    </button>
                  </li>
                ))}
              </ul>
            )}
            {error && <p role="alert" className="mt-3 text-sm text-danger">{error}</p>}
          </div>
          <div className="mt-8 flex items-center justify-between">
            <Button variant="danger-text" onClick={close}>Cancelar</Button>
            <Button onClick={startUpload} disabled={files.length === 0 || !token}>Cargar</Button>
          </div>
        </>
      )}

      {step === "uploading" && (
        <>
          <h2 id={TITLE_ID} className="pt-6 text-center text-2xl font-bold text-[#4A4B4C]">Cargando archivos...</h2>
          <div
            role="progressbar"
            aria-label="Progreso de carga"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={Math.round(progress * 100)}
            className="mx-auto mt-10 h-10 w-full max-w-[455px] rounded-full bg-track p-1"
          >
            <div
              className="h-full rounded-full bg-progress bg-[length:455px_100%] transition-[width] duration-200"
              style={{ width: `max(2rem, ${progress * 100}%)` }}
            />
          </div>
          <div className="mt-20 flex items-center justify-between">
            <Button variant="danger-text" onClick={close}>Cancelar</Button>
            <Button onClick={() => setStep("done")} disabled={!finished}>Finalizar</Button>
          </div>
        </>
      )}

      {step === "done" && (
        <>
          <h2 id={TITLE_ID} className="text-center text-xl font-bold text-[#4A4B4C]">
            Se han agregado los siguientes archivos
          </h2>
          <ul className="mx-auto mt-4 flex min-h-0 flex-1 flex-col gap-3 overflow-y-auto">
            {uploaded.map((file) => (
              <li key={file.filename} className="grid grid-cols-[auto_1fr_auto] items-center gap-5">
                <CloudDoneIcon size={26} className="text-ink" />
                <span className="truncate text-base" title={file.original_name}>{file.original_name}</span>
                <span className="text-[11px] text-muted">{formatDateTime(file.uploaded_at)}</span>
              </li>
            ))}
          </ul>
          <div className="mt-6 flex justify-end">
            <Button onClick={close}>Cerrar</Button>
          </div>
        </>
      )}
    </Modal>
  );
};

export default Upload;
