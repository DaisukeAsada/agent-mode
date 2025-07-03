<template>
  <v-alert v-if="message" type="error" variant="tonal" class="my-2" data-testid="error-message">
    <v-icon start>mdi-alert-circle</v-icon>
    {{ message }}
  </v-alert>
</template>

<script setup lang="ts">
/**
 * エラーメッセージ表示コンポーネント
 * @prop message エラーメッセージ
 */
import { defineProps } from 'vue'

defineProps<{ message: string }>()
</script>

<style scoped></style>
