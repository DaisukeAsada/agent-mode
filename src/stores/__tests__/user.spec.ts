import { setActivePinia, createPinia } from 'pinia'
import { useUserStore } from '../user'
import { vi, describe, it, expect, beforeEach } from 'vitest'
import * as userApi from '@/services/userApi'
import type { User, UserInput } from '@/types'
import type { AxiosResponse } from 'axios'
import { AxiosHeaders } from 'axios'

const mockUsers: User[] = [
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
    createdAt: '2023-01-02T10:00:00Z',
    updatedAt: '2023-01-11T15:30:00Z',
  },
]

function createAxiosResponse<T>(data: T): AxiosResponse<T> {
  return {
    data,
    status: 200,
    statusText: 'OK',
    headers: {},
    config: { headers: new AxiosHeaders() },
  }
}

describe('UserStore', () => {
  beforeEach(() => {
    setActivePinia(createPinia())
    vi.resetAllMocks()
  })

  it('fetchUsers: ユーザー一覧を取得しstateに格納する', async () => {
    vi.spyOn(userApi.userApi, 'getAll').mockResolvedValue(createAxiosResponse(mockUsers))
    const store = useUserStore()
    await store.fetchUsers()
    expect(store.users).toHaveLength(2)
    expect(store.users[0].userId).toBe('user1')
  })

  it('fetchUserById: 指定IDのユーザーを取得しcurrentUserに格納する', async () => {
    vi.spyOn(userApi.userApi, 'getById').mockImplementation((id: string) =>
      Promise.resolve(createAxiosResponse(mockUsers.find((u) => u.userId === id)!)),
    )
    const store = useUserStore()
    await store.fetchUserById('user2')
    expect(store.currentUser?.userName).toBe('鈴木次郎')
  })

  it('createUser: 新規ユーザーを追加しstateに反映する', async () => {
    const input: UserInput = { userName: '新規', email: 'new@example.com', deleted: false }
    const created: User = { ...input, userId: 'user3', createdAt: '', updatedAt: '' }
    vi.spyOn(userApi.userApi, 'create').mockResolvedValue(createAxiosResponse(created))
    const store = useUserStore()
    await store.createUser(input)
    expect(store.users.some((u) => u.userId === 'user3')).toBe(true)
  })

  it('updateUser: 既存ユーザーを更新しstateに反映する', async () => {
    const updated: User = { ...mockUsers[0], userName: '山田花子' }
    vi.spyOn(userApi.userApi, 'update').mockResolvedValue(createAxiosResponse(updated))
    const store = useUserStore()
    store.users = [...mockUsers]
    await store.updateUser('user1', { userName: '山田花子', email: updated.email, deleted: false })
    expect(store.users[0].userName).toBe('山田花子')
  })

  it('deleteUser: 指定ユーザーを削除しstateから除外する', async () => {
    vi.spyOn(userApi.userApi, 'delete').mockResolvedValue(createAxiosResponse(undefined))
    const store = useUserStore()
    store.users = [...mockUsers]
    await store.deleteUser('user1')
    expect(store.users.some((u) => u.userId === 'user1')).toBe(false)
  })

  it('filteredUsers: 検索クエリでユーザーをフィルタリング', () => {
    const store = useUserStore()
    store.users = [...mockUsers]
    store.setSearchQuery('山田')
    expect(store.filteredUsers).toHaveLength(1)
    expect(store.filteredUsers[0].userName).toBe('山田太郎')
  })

  it('paginatedUsers: ページネーションでユーザーを分割', () => {
    const store = useUserStore()
    store.users = Array.from({ length: 25 }, (_, i) => ({
      ...mockUsers[0],
      userId: `u${i}`,
      userName: `ユーザー${i}`,
    }))
    store.itemsPerPage = 10
    store.setPage(2)
    expect(store.paginatedUsers).toHaveLength(10)
    expect(store.paginatedUsers[0].userId).toBe('u10')
  })
})
