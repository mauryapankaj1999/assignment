export interface Photo {
  id: number;
  title: string;
  url: string;
  thumbnailUrl: string;
}

export interface ApiResponse<T> {
  data: T;
  success: boolean;
  message?: string;
}