<template>
  <v-overlay :model-value="isVisible" class="d-flex align-center justify-center" persistent>
    <v-progress-circular indeterminate color="primary" size="48" />
  </v-overlay>
</template>

<script setup lang="ts">
/**
 * ローディングスピナー表示コンポーネント
 * @prop isVisible 表示状態
 */
import { defineProps } from 'vue'

defineProps<{ isVisible: boolean }>()
</script>

<style scoped></style>
