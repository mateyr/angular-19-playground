export type ApiResponse<T> = {
  data: {
    totalItems: number;
    startIndex: number;
    totalPages: number;
    items: T[];
  };
};
