export interface User {
  id: number
  name: string
  email: string
  phone: string
  company: {
    name: string
  }
}

export interface UserFilters {
  search: string
  page: number
  limit: number
}
