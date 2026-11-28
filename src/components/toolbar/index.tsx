import { DownloadIcon, ProcessIcon, SearchIcon, TrashIcon } from "@/components/icons";
import Button from "@/components/ui/Button";
import IconButton from "@/components/ui/IconButton";
import type { SortDirection, SortState, ViewMode } from "@/types/image";
import SortDropdown from "./SortDropdown";
import ViewToggle from "./ViewToggle";

interface Props {
  search: string;
  onSearchChange: (value: string) => void;
  sort: SortState;
  onSortChange: (sort: SortState) => void;
  view: ViewMode;
  onViewChange: (view: ViewMode) => void;
  onUpload: () => void;
  onProcess: () => void;
  processing: boolean;
  canProcess: boolean;
  onDownload: () => void;
  canDownload: boolean;
  onDelete: () => void;
  deleteCount: number;
}

const dateOptions: { direction: SortDirection; label: string }[] = [
  { direction: "desc", label: "Más reciente" },
  { direction: "asc", label: "Más antigua" },
];
const nameOptions: { direction: SortDirection; label: string }[] = [
  { direction: "asc", label: "A – Z" },
  { direction: "desc", label: "Z – A" },
];

export default function Toolbar(props: Props) {
  const { sort, onSortChange, deleteCount } = props;

  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-center justify-between gap-4 pt-2">
        <nav aria-label="Ruta" className="text-base">
          <ol className="flex items-center gap-1.5">
            <li>Documentos</li>
            <li aria-hidden="true">&gt;</li>
            <li className="font-bold" aria-current="page">Carga</li>
          </ol>
        </nav>
        <Button onClick={props.onUpload} className="px-4! py-2.5! text-sm!">Subir archivo</Button>
      </div>

      <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
        <label className="flex h-10 w-full items-center rounded-full bg-white pl-7 pr-4 lg:w-[200px]">
          <span className="sr-only">Buscar</span>
          <input
            type="search"
            placeholder="Buscar"
            value={props.search}
            onChange={(event) => props.onSearchChange(event.target.value)}
            className="w-full bg-transparent text-base outline-hidden placeholder:text-[#5B5E6B]"
          />
          <SearchIcon size={20} className="shrink-0 text-ink" />
        </label>

        <div className="flex flex-1 items-center gap-6 lg:gap-[142px] lg:pl-[136px]">
          <SortDropdown
            label="Fecha"
            active={sort.field === "date"}
            direction={sort.direction}
            options={dateOptions}
            onSelect={(direction) => onSortChange({ field: "date", direction })}
          />
          <SortDropdown
            label="Nombre"
            active={sort.field === "name"}
            direction={sort.direction}
            options={nameOptions}
            onSelect={(direction) => onSortChange({ field: "name", direction })}
          />
        </div>

        <div className="flex items-center gap-5 lg:pr-7">
          <ViewToggle value={props.view} onChange={props.onViewChange} />
          <div className="flex items-center gap-2">
            <IconButton
              label={props.processing ? "Procesando imágenes…" : "Procesar imágenes con IA"}
              onClick={props.onProcess}
              disabled={!props.canProcess || props.processing}
              busy={props.processing}
            >
              <ProcessIcon size={20} />
            </IconButton>
            <IconButton label="Descargar imagen" onClick={props.onDownload} disabled={!props.canDownload}>
              <DownloadIcon size={20} />
            </IconButton>
            <IconButton
              label={deleteCount > 1 ? `Eliminar ${deleteCount} archivos` : "Eliminar archivo"}
              onClick={props.onDelete}
              disabled={deleteCount === 0}
            >
              <TrashIcon size={20} />
            </IconButton>
          </div>
        </div>
      </div>
    </div>
  );
}
