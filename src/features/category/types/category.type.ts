export interface IGetCategoriesParams {
  page?: number;
  limit?: number;
  search?: string;
  sortBy?: string;
  sortOrder?: "asc" | "desc";
  isFeatured?: boolean;
  isActive?: boolean;
  includeInactive?: boolean;
}
