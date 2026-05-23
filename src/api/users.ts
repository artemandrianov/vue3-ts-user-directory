import type { User } from '@/types'

const BASE_URL = 'https://jsonplaceholder.typicode.com/users'

export const fetchUsers = async (signal: AbortSignal): Promise<User[]> => {
  const response = await fetch(BASE_URL, { signal })

  if (!response.ok) {
    throw new Error('Ошибка загрузки данных')
  }

  return response.json()
}