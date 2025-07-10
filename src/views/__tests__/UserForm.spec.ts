import { describe, it, expect, vi, beforeEach } from 'vitest'
import { mount } from '@vue/test-utils'
import UserForm from '../UserForm.vue'
import { createTestingPinia } from '@pinia/testing'
import { useUserStore } from '@/stores/user'
import type { User } from '@/types'
import { createRouter, createMemoryHistory, type Router } from 'vue-router'
import { routes } from '@/router'

describe('UserForm', () => {
  let mockRouter: Router
  beforeEach(() => {
    mockRouter = createRouter({
      history: createMemoryHistory(),
      routes: routes,
    })
    vi.clearAllMocks()
  })

  it('バリデーションエラー時はエラーメッセージが表示される', async () => {
    const wrapper = mount(UserForm, {
      global: {
        plugins: [createTestingPinia({ stubActions: false }), mockRouter],
        stubs: {
          AppHeader: true,
          LoadingSpinner: true,
          ErrorMessage: true,
        },
      },
      props: { isEditMode: false },
    })
    // ユーザー名・メールアドレス未入力で送信
    await wrapper.find('form').trigger('submit.prevent')
    expect(wrapper.text()).toContain('ユーザー名は必須です')
    expect(wrapper.text()).toContain('メールアドレスは必須です')
  })

  it('正しい入力で送信時、ストアのcreateUserが呼ばれる', async () => {
    const wrapper = mount(UserForm, {
      global: {
        plugins: [createTestingPinia(), mockRouter],
        stubs: {
          AppHeader: true,
          LoadingSpinner: true,
          ErrorMessage: true,
        },
      },
      props: { isEditMode: false },
    })
    const store = useUserStore()
    const createUserMock = vi.spyOn(store, 'createUser').mockResolvedValue({
      userId: 'user3',
      userName: '新規',
      email: 'new@example.com',
      deleted: false,
      createdAt: '',
      updatedAt: '',
    } as User)
    await wrapper.find('[data-testid="user-id-input"]').find('input').setValue('user3')
    await wrapper.find('[data-testid="user-name-input"]').find('input').setValue('新規')
    await wrapper.find('[data-testid="user-email-input"]').find('input').setValue('new@example.com')
    await wrapper.find('form').trigger('submit.prevent')
    expect(createUserMock).toHaveBeenCalled()
  })
})
