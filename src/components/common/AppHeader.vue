<template>
  <v-app-bar app color="primary" dark>
    <v-toolbar-title>{{ title }}</v-toolbar-title>
    <slot />
  </v-app-bar>
</template>

<script setup lang="ts">
/**
 * アプリケーション共通ヘッダー
 * @prop title ヘッダータイトル
 */
defineProps<{ title: string }>()
</script>

<style scoped></style>
