import type { AxiosInstance } from 'axios'
import MockAdapter from 'axios-mock-adapter'
import type { User, UserInput } from '@/types'

// モックデータ
let users: User[] = [
  {
    userId: 'user1',
    userName: '山田太郎',
    email: 'test1@example.com',
    deleted: false,
    createdAt: '2023-01-01T10:00:00Z',
    updatedAt: '2023-01-10T15:30:00Z',
  },
  {
    userId: 'user2',
    userName: '鈴木次郎',
    email: 'test2@example.com',
    deleted: false,
    createdAt: '2023-01-02T11:00:00Z',
    updatedAt: '2023-01-11T16:30:00Z',
  },
]

export function setupApiMock(apiClient: AxiosInstance) {
  const mock = new MockAdapter(apiClient, { delayResponse: 500 })

  // GET /users
  mock.onGet(`/users`).reply(200, users)

  // GET /users/:userId
  mock.onGet(new RegExp(`/users/[^/]+$`)).reply((config) => {
    const userId = config.url!.split('/').pop()!
    const user = users.find((u) => u.userId === userId)
    if (user) return [200, user]
    return [404, { message: 'ユーザーが見つかりません' }]
  })

  // POST /users
  mock.onPost(`/users`).reply((config) => {
    const data: UserInput = JSON.parse(config.data)
    const newUser: User = {
      ...data,
      userId: `user${users.length + 1}`,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    }
    users.push(newUser)
    return [201, newUser]
  })

  // PUT /users/:userId
  mock.onPut(new RegExp(`/users/[^/]+$`)).reply((config) => {
    const userId = config.url!.split('/').pop()!
    const data: UserInput = JSON.parse(config.data)
    const idx = users.findIndex((u) => u.userId === userId)
    if (idx === -1) return [404, { message: 'ユーザーが見つかりません' }]
    users[idx] = {
      ...users[idx],
      ...data,
      updatedAt: new Date().toISOString(),
    }
    return [200, users[idx]]
  })

  // DELETE /users/:userId
  mock.onDelete(new RegExp(`/users/[^/]+$`)).reply((config) => {
    const userId = config.url!.split('/').pop()!
    const idx = users.findIndex((u) => u.userId === userId)
    if (idx === -1) return [404, { message: 'ユーザーが見つかりません' }]
    users = users.filter((u) => u.userId !== userId)
    return [204]
  })
}
