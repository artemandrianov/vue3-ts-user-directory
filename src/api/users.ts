import type { User } from '@/types'

const BASE_URL = 'https://jsonplaceholder.typicode.com/users'

export const fetchUsers = async (): Promise<User[]> => {
  const response = await fetch(BASE_URL)

  if (!response.ok) {
    throw new Error('Ошибка загрузки данных')
  }

  return response.json()
}