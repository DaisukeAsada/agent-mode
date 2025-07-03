<template>
  <v-row class="my-2" align="center" no-gutters>
    <v-col cols="12" sm="8" md="6">
      <v-text-field
        v-model="keyword"
        label="ユーザー名・メールで検索"
        clearable
        @keyup.enter="onSearch"
        @click:clear="onClear"
        data-testid="search-input"
      />
    </v-col>
    <v-col cols="auto">
      <v-btn color="primary" @click="onSearch" data-testid="search-btn">検索</v-btn>
    </v-col>
  </v-row>
</template>

<script setup lang="ts">
/**
 * ユーザー検索ボックス
 * @prop value 検索キーワード
 * @emits input 入力値変更
 * @emits search 検索実行
 */
import { ref, watch } from 'vue'
import { defineProps, defineEmits } from 'vue'

const props = defineProps<{ value: string }>()
const emit = defineEmits(['input', 'search'])

const keyword = ref(props.value)

watch(
  () => props.value,
  (val) => {
    keyword.value = val
  },
)

watch(keyword, (val) => {
  emit('input', val)
})

const onSearch = () => {
  emit('search', keyword.value)
}
const onClear = () => {
  keyword.value = ''
  emit('search', '')
}
</script>

<style scoped></style>
