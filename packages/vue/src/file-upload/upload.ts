export interface UploadItem {
  id: number;
  file: File;
  state: 'uploading' | 'done' | 'failed';
  progress: number;
  message: string;
}
