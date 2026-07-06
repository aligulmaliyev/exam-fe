// Matches Spring Boot ApiResponse<T>: { success: boolean, data: T }
export interface ApiResponse<T> {
  success: boolean
  data: T
}

// Matches Spring Boot PageResponse<T>: { items, total, page, limit }
export interface PageResponse<T> {
  items: T[]
  total: number
  page: number
  limit: number
}

// Expanded pagination shape used by DataTable (computed fields added)
export interface Pagination {
  page: number
  limit: number
  total: number
  totalPages: number
  hasNext: boolean
  hasPrev: boolean
}

// Converts a PageResponse to the Pagination shape expected by DataTable
export function toPagination(res: { total: number; page: number; limit: number }): Pagination {
  const totalPages = Math.ceil(res.total / res.limit) || 1
  return {
    page: res.page,
    limit: res.limit,
    total: res.total,
    totalPages,
    hasNext: res.page < totalPages,
    hasPrev: res.page > 1,
  }
}

// Standard error response shape
export interface ApiError {
  success: false
  error: {
    code: string
    message: string
    details?: { field: string; message: string }[]
  }
}
