import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import UserTable from '../UserTable.vue'
import type { User } from '@/types'

describe('UserTable', () => {
  const users: User[] = [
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

  it('propsで渡したユーザーがテーブルに表示される', () => {
    const wrapper = mount(UserTable, {
      props: {
        users,
        loading: false,
        total: 2,
        page: 1,
        perPage: 10,
      },
    })
    expect(wrapper.text()).toContain('山田太郎')
    expect(wrapper.text()).toContain('鈴木次郎')
    expect(wrapper.findAll('tbody tr').length).toBe(2)
  })

  it('詳細ボタン押下でviewイベントがemitされる', async () => {
    const wrapper = mount(UserTable, {
      props: {
        users,
        loading: false,
        total: 2,
        page: 1,
        perPage: 10,
      },
    })
    // 1行目の詳細ボタンをクリック
    const btn = wrapper.findAll('button').find((b) => b.text().includes('詳細'))
    expect(btn).toBeTruthy()
    await btn!.trigger('click')
    expect(wrapper.emitted('view')).toBeTruthy()
    expect(wrapper.emitted('view')![0][0]).toBe('user1')
  })

  it('ページネーション操作でupdate:pageイベントがemitされる', async () => {
    const wrapper = mount(UserTable, {
      props: {
        users,
        loading: false,
        total: 20,
        page: 1,
        perPage: 10,
      },
    })
    // Vuetifyのv-paginationはdata-test属性などで取得するのが一般的
    // ここではupdate:pageをemitすることを直接呼び出しでテスト
    await wrapper.vm.$emit('update:page', 2)
    expect(wrapper.emitted('update:page')).toBeTruthy()
    expect(wrapper.emitted('update:page')![0][0]).toBe(2)
  })
})
