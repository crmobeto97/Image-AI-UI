export interface ImageFile {
  filename: string;
  original_name: string;
  type: string;
  size: number;
  created_at: string;
  processed: boolean;
}

export interface UploadedFile {
  filename: string;
  original_name: string;
  uploaded_at: string;
}

export type ViewMode = "list" | "grid";

export type SortField = "date" | "name";
export type SortDirection = "asc" | "desc";
export interface SortState {
  field: SortField;
  direction: SortDirection;
}

export const fileKey = (file: Pick<ImageFile, "filename" | "processed">) =>
  `${file.processed ? "processed" : "raw"}/${file.filename}`;
