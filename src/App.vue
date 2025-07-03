<script setup lang="ts">
import { computed } from 'vue'
import { RouterView } from 'vue-router'
import { storeToRefs } from 'pinia'
import AppHeader from '@/components/common/AppHeader.vue'
import ErrorMessage from '@/components/common/ErrorMessage.vue'
import { useErrorStore } from '@/stores/error'

const errorStore = useErrorStore()
const { globalError, notificationError, notificationSuccess, showNotification } =
  storeToRefs(errorStore)

const snackbarColor = computed(() =>
  notificationError.value ? 'error' : notificationSuccess.value ? 'success' : 'info',
)
const snackbarMessage = computed(() => notificationError.value || notificationSuccess.value || '')
const closeSnackbar = () => {
  errorStore.clearNotification()
}
</script>

<template>
  <v-app>
    <AppHeader title="ユーザーマスタ管理システム" />
    <v-main>
      <v-container class="py-4" fluid>
        <!-- グローバルエラー -->
        <ErrorMessage v-if="globalError" :message="globalError" class="mb-4" />
        <!-- 通知スナックバー -->
        <v-snackbar
          v-model="showNotification"
          :color="snackbarColor"
          timeout="4000"
          location="top right"
          multi-line
          @update:model-value="
            (val: boolean) => {
              if (!val) closeSnackbar()
            }
          "
        >
          {{ snackbarMessage }}
        </v-snackbar>
        <!-- ルートビュー -->
        <RouterView />
      </v-container>
    </v-main>
  </v-app>
</template>

<style scoped>
.v-main {
  background: #f8f9fa;
  min-height: 100vh;
}
</style>
