<template>
  <v-container>
    <app-header title="ユーザー詳細" />
    <loading-spinner :is-visible="loading" />
    <error-message v-if="error" :message="error" />
    <v-card v-if="user" class="my-4">
      <v-card-title class="text-h6">ユーザー情報</v-card-title>
      <v-card-text>
        <v-list dense>
          <v-list-item
            ><v-list-item-title>ユーザーID: {{ user.userId }}</v-list-item-title></v-list-item
          >
          <v-list-item
            ><v-list-item-title>ユーザー名: {{ user.userName }}</v-list-item-title></v-list-item
          >
          <v-list-item
            ><v-list-item-title>メールアドレス: {{ user.email }}</v-list-item-title></v-list-item
          >
          <v-list-item
            ><v-list-item-title
              >削除フラグ: <v-checkbox :model-value="user.deleted" readonly /></v-list-item-title
          ></v-list-item>
          <v-list-item
            ><v-list-item-title>作成日時: {{ user.createdAt }}</v-list-item-title></v-list-item
          >
          <v-list-item
            ><v-list-item-title>更新日時: {{ user.updatedAt }}</v-list-item-title></v-list-item
          >
        </v-list>
      </v-card-text>
      <v-card-actions>
        <v-btn color="primary" @click="goToEdit" data-testid="edit-btn">編集</v-btn>
        <v-btn color="error" @click="showDialog = true" data-testid="delete-btn">削除</v-btn>
        <v-btn color="secondary" @click="goToList" data-testid="back-btn">戻る</v-btn>
      </v-card-actions>
    </v-card>
    <confirm-dialog
      :is-open="showDialog"
      title="確認"
      :message="`ユーザー「${user?.userName ?? ''}」を削除してもよろしいですか？`"
      @confirm="onDelete"
      @cancel="showDialog = false"
      @update:isOpen="showDialog = $event"
    />
  </v-container>
</template>

<script setup lang="ts">
import { ref, onMounted, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { storeToRefs } from 'pinia'
import { useUserStore } from '@/stores/user'
import AppHeader from '@/components/common/AppHeader.vue'
import ConfirmDialog from '@/components/common/ConfirmDialog.vue'
import LoadingSpinner from '@/components/common/LoadingSpinner.vue'
import ErrorMessage from '@/components/common/ErrorMessage.vue'

const route = useRoute()
const router = useRouter()
const userStore = useUserStore()
const { currentUser: user, loading, error } = storeToRefs(userStore)
const showDialog = ref(false)

const fetchUser = async () => {
  const userId = route.params.userId as string
  await userStore.fetchUserById(userId)
}

onMounted(fetchUser)
watch(() => route.params.userId, fetchUser)

const goToEdit = () => {
  if (user.value) router.push(`/users/${user.value.userId}/edit`)
}
const goToList = () => {
  router.push('/')
}
const onDelete = async () => {
  if (!user.value) return
  try {
    await userStore.deleteUser(user.value.userId)
    router.push('/')
  } catch {
    // エラーはストアで管理
  } finally {
    showDialog.value = false
  }
}
</script>

<style scoped></style>
