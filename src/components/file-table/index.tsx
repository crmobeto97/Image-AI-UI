import Checkbox from "@/components/ui/Checkbox";
import { fileKey, type ImageFile } from "@/types/image";
import { formatDateTime } from "@/utils/format";

interface Props {
  files: ImageFile[];
  selectedKey: string | null;
  checked: Set<string>;
  onSelect: (file: ImageFile) => void;
  onToggle: (file: ImageFile, checked: boolean) => void;
  onToggleAll: (checked: boolean) => void;
}

export default function FileTable({ files, selectedKey, checked, onSelect, onToggle, onToggleAll }: Props) {
  const allChecked = files.length > 0 && files.every((file) => checked.has(fileKey(file)));
  const someChecked = !allChecked && files.some((file) => checked.has(fileKey(file)));

  return (
    <table className="w-full border-collapse text-left">
      <thead>
        <tr className="text-sm font-bold text-muted">
          <th scope="col" className="w-10 pb-2 pl-1">
            <Checkbox checked={allChecked} indeterminate={someChecked} onChange={onToggleAll} label="Seleccionar todos" />
          </th>
          <th scope="col" className="w-[32%] pb-2">Archivo</th>
          <th scope="col" className="w-[32%] pb-2">Tipo</th>
          <th scope="col" className="pb-2">Fecha</th>
        </tr>
      </thead>
      <tbody>
        {files.map((file) => {
          const key = fileKey(file);
          const selected = key === selectedKey;
          return (
            <tr
              key={key}
              onClick={() => onSelect(file)}
              aria-selected={selected}
              className={`cursor-pointer border-b border-line ${selected ? "bg-[#E8ECF3]" : "hover:bg-canvas/70"}`}
            >
              <td className="py-1 pl-1">
                <Checkbox
                  checked={checked.has(key)}
                  onChange={(value) => onToggle(file, value)}
                  label={`Seleccionar ${file.original_name}`}
                />
              </td>
              <td className="max-w-0 truncate py-1 pr-4 text-base text-muted" title={file.original_name}>
                {file.original_name}
              </td>
              <td className="py-1 text-base font-bold">{file.type}</td>
              <td className="py-1 text-[11px] text-muted">{formatDateTime(file.created_at)}</td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );
}
