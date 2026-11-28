"use client";

import { useState } from "react";
import { ImagePlaceholderIcon } from "@/components/icons";
import { fileKey, type ImageFile } from "@/types/image";
import { formatShortDate } from "@/utils/format";

interface Props {
  files: ImageFile[];
  selectedKey: string | null;
  onSelect: (file: ImageFile) => void;
  thumbnailUrl: (file: ImageFile) => string;
}

function Thumbnail({ src, alt, selected }: { src: string; alt: string; selected: boolean }) {
  const [failed, setFailed] = useState(false);
  return (
    <div
      className={`flex aspect-square w-full items-center justify-center overflow-hidden rounded-[4px] ${selected ? "bg-selected text-[#1F2A3C] ring-4 ring-selected" : "bg-thumb text-[#9CA3AF]"}`}
    >
      {failed ? (
        <ImagePlaceholderIcon size={56} strokeWidth={1.5} />
      ) : (
        // eslint-disable-next-line @next/next/no-img-element -- images come from the API, not from /public
        <img src={src} alt={alt} loading="lazy" onError={() => setFailed(true)} className="h-full w-full object-cover" />
      )}
    </div>
  );
}

export default function FileGrid({ files, selectedKey, onSelect, thumbnailUrl }: Props) {
  return (
    <ul className="grid grid-cols-[repeat(auto-fill,minmax(125px,1fr))] gap-x-8 gap-y-6">
      {files.map((file) => {
        const key = fileKey(file);
        const selected = key === selectedKey;
        return (
          <li key={key}>
            <button
              type="button"
              aria-pressed={selected}
              onClick={() => onSelect(file)}
              className="flex w-full flex-col items-center rounded-md text-center focus-visible:outline-solid focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand"
            >
              <Thumbnail src={thumbnailUrl(file)} alt={file.original_name} selected={selected} />
              <span className="mt-2 w-full truncate text-base leading-5" title={file.original_name}>
                {file.original_name}
              </span>
              <span className="text-[11px] leading-4 text-muted">{formatShortDate(file.created_at)}</span>
            </button>
          </li>
        );
      })}
    </ul>
  );
}
