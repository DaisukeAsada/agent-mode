/**
 * ユーザー情報の状態管理ストア
 *
 * - ユーザー一覧・詳細・ページネーション・検索状態を一元管理
 * - APIサービスと連携しCRUD操作を提供
 *
 * @example
 * const userStore = useUserStore()
 * await userStore.fetchUsers()
 */
import { defineStore } from 'pinia'
import { userApi } from '@/services/userApi'
import type { User, UserInput } from '@/types'

export const useUserStore = defineStore('user', {
  state: () => ({
    /** ユーザー一覧 */
    users: [] as User[],
    /** 現在選択中のユーザー */
    currentUser: null as User | null,
    /** ローディング状態 */
    loading: false,
    /** エラーメッセージ */
    error: null as string | null,
    /** 総ユーザー数 */
    totalUsers: 0,
    /** 現在のページ番号 */
    currentPage: 1,
    /** 1ページあたりの表示件数 */
    itemsPerPage: 10,
    /** 検索クエリ */
    searchQuery: '',
  }),

  getters: {
    /**
     * 検索クエリでフィルタしたユーザー一覧
     */
    filteredUsers(state): User[] {
      if (!state.searchQuery) return state.users
      const query = state.searchQuery.toLowerCase()
      return state.users.filter(
        (user: User) =>
          user.userName.toLowerCase().includes(query) || user.email.toLowerCase().includes(query),
      )
    },
    /**
     * ページネーション済みユーザー一覧
     */
    paginatedUsers(state): User[] {
      const filtered = this.filteredUsers as User[]
      const start = (state.currentPage - 1) * state.itemsPerPage
      const end = start + state.itemsPerPage
      return filtered.slice(start, end)
    },
    /**
     * 総ページ数
     */
    pageCount(state): number {
      const filtered = this.filteredUsers as User[]
      return Math.ceil(filtered.length / state.itemsPerPage)
    },
  },

  actions: {
    /**
     * ユーザー一覧をAPIから取得
     */
    async fetchUsers() {
      this.loading = true
      this.error = null
      try {
        const response = await userApi.getAll()
        this.users = response.data
        this.totalUsers = response.data.length
      } catch (error) {
        this.error = '利用者情報の取得に失敗しました'
        console.error('Error fetching users:', error)
      } finally {
        this.loading = false
      }
    },
    /**
     * ユーザーIDで詳細情報を取得
     */
    async fetchUserById(userId: string) {
      this.loading = true
      this.error = null
      try {
        const response = await userApi.getById(userId)
        this.currentUser = response.data
      } catch (error) {
        this.error = '利用者情報の取得に失敗しました'
        console.error(`Error fetching user ${userId}:`, error)
      } finally {
        this.loading = false
      }
    },
    /**
     * ユーザー新規作成
     */
    async createUser(user: UserInput) {
      this.loading = true
      this.error = null
      try {
        const response = await userApi.create(user)
        this.users.push(response.data)
        this.currentUser = response.data
        return response.data
      } catch (error) {
        this.error = '利用者の登録に失敗しました'
        console.error('Error creating user:', error)
        throw error
      } finally {
        this.loading = false
      }
    },
    /**
     * ユーザー情報を更新
     */
    async updateUser(userId: string, userData: UserInput) {
      this.loading = true
      this.error = null
      try {
        const response = await userApi.update(userId, userData)
        const index = this.users.findIndex((u) => u.userId === userId)
        if (index !== -1) {
          this.users[index] = response.data
        }
        this.currentUser = response.data
        return response.data
      } catch (error) {
        this.error = '利用者情報の更新に失敗しました'
        console.error(`Error updating user ${userId}:`, error)
        throw error
      } finally {
        this.loading = false
      }
    },
    /**
     * ユーザーを論理削除
     */
    async deleteUser(userId: string) {
      this.loading = true
      this.error = null
      try {
        await userApi.delete(userId)
        this.users = this.users.filter((u) => u.userId !== userId)
        if (this.currentUser?.userId === userId) {
          this.currentUser = null
        }
      } catch (error) {
        this.error = '利用者の削除に失敗しました'
        console.error(`Error deleting user ${userId}:`, error)
        throw error
      } finally {
        this.loading = false
      }
    },
    /**
     * 検索クエリを設定
     */
    setSearchQuery(query: string) {
      this.searchQuery = query
      this.currentPage = 1 // 検索クエリが変更されたら最初のページに戻る
    },
    /**
     * ページ番号を設定
     */
    setPage(page: number) {
      this.currentPage = page
    },
  },
})
