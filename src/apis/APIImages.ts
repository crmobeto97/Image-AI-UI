import type { ImageFile, UploadedFile } from "@/types/image";
import { Backend } from "@/utils/constants";
import { api } from "./axiosConfig";

interface UploadOptions {
  onProgress?: (fraction: number) => void;
  signal?: AbortSignal;
}

const fileParams = (token: string, file: Pick<ImageFile, "filename" | "processed">) => ({
  uuid: token,
  status_process: file.processed,
  filename: file.filename,
});

export const ImagesAPI = {
  async list(token: string): Promise<ImageFile[]> {
    const response = await api.get<{ data: ImageFile[] }>("images/list", { params: { uuid: token } });
    return response.data.data ?? [];
  },

  async getFile(token: string, file: Pick<ImageFile, "filename" | "processed">): Promise<Blob> {
    const response = await api.get<Blob>("images/file", {
      params: fileParams(token, file),
      responseType: "blob",
    });
    return response.data;
  },

  /** Direct URL, used by <img> thumbnails. */
  fileUrl(token: string, file: Pick<ImageFile, "filename" | "processed">): string {
    const params = new URLSearchParams({
      uuid: token,
      status_process: String(file.processed),
      filename: file.filename,
    });
    return `${Backend}images/file?${params.toString()}`;
  },

  async deleteFile(token: string, file: Pick<ImageFile, "filename" | "processed">): Promise<void> {
    await api.delete("images/file", { params: fileParams(token, file) });
  },

  async upload(token: string, files: File[], { onProgress, signal }: UploadOptions = {}): Promise<UploadedFile[]> {
    const data = new FormData();
    data.append("token", token);
    files.forEach((file) => data.append("files", file));
    const response = await api.post<{ data?: UploadedFile[] }>("images/raw", data, {
      signal,
      onUploadProgress: (event) => {
        if (onProgress && event.total) onProgress(event.loaded / event.total);
      },
    });
    return response.data.data ?? [];
  },

  async process(token: string): Promise<void> {
    const data = new FormData();
    data.append("token", token);
    await api.post("detect/", data);
  },
};
