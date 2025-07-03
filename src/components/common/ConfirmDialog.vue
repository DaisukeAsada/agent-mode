<template>
  <v-dialog :model-value="isOpen" @update:model-value="onDialogUpdate" max-width="400">
    <v-card>
      <v-card-title class="text-h6">{{ title }}</v-card-title>
      <v-card-text>{{ message }}</v-card-text>
      <v-card-actions>
        <v-spacer />
        <v-btn color="primary" @click="onConfirm" data-testid="confirm-btn">はい</v-btn>
        <v-btn color="secondary" @click="onCancel" data-testid="cancel-btn">いいえ</v-btn>
      </v-card-actions>
    </v-card>
  </v-dialog>
</template>

<script setup lang="ts">
/**
 * 確認ダイアログ
 * @prop title ダイアログタイトル
 * @prop message 確認メッセージ
 * @prop isOpen 表示状態
 * @emits confirm 確認ボタンクリック
 * @emits cancel キャンセルボタンクリック
 * @emits update:isOpen 表示状態変更
 */
import { defineProps, defineEmits } from 'vue'

const { title, message, isOpen } = defineProps<{
  title: string
  message: string
  isOpen: boolean
}>()
const emit = defineEmits(['confirm', 'cancel', 'update:isOpen'])

const onConfirm = () => {
  emit('confirm')
  emit('update:isOpen', false)
}
const onCancel = () => {
  emit('cancel')
  emit('update:isOpen', false)
}
const onDialogUpdate = (val: boolean) => {
  emit('update:isOpen', val)
}
</script>

<style scoped></style>
