<template>
  <v-container>
    <app-header :title="isEditMode ? 'ユーザー編集' : 'ユーザー登録'" />
    <loading-spinner :is-visible="isSubmitting || loading" />
    <error-message v-if="error" :message="error" />
    <v-form @submit.prevent="onSubmit" ref="formRef">
      <v-card class="my-4">
        <v-card-title class="text-h6">ユーザー情報フォーム</v-card-title>
        <v-card-text>
          <v-row>
            <v-col cols="12" md="6">
              <v-text-field
                v-model="form.userId"
                label="ユーザーID"
                :readonly="isEditMode"
                :error-messages="getFieldError('userId')"
                @blur="touchField('userId')"
                required
                data-testid="user-id-input"
              />
            </v-col>
            <v-col cols="12" md="6">
              <v-text-field
                v-model="form.userName"
                label="ユーザー名"
                :error-messages="getFieldError('userName')"
                @blur="touchField('userName')"
                required
                data-testid="user-name-input"
              />
            </v-col>
            <v-col cols="12" md="6">
              <v-text-field
                v-model="form.email"
                label="メールアドレス"
                :error-messages="getFieldError('email')"
                @blur="touchField('email')"
                required
                data-testid="user-email-input"
              />
            </v-col>
            <v-col cols="12" md="6">
              <v-checkbox
                v-model="form.deleted"
                label="削除フラグ"
                data-testid="user-deleted-checkbox"
              />
            </v-col>
          </v-row>
        </v-card-text>
        <v-card-actions>
          <v-btn color="primary" type="submit" :disabled="isSubmitting" data-testid="save-btn"
            >保存</v-btn
          >
          <v-btn
            color="secondary"
            @click="onCancel"
            :disabled="isSubmitting"
            data-testid="cancel-btn"
            >キャンセル</v-btn
          >
        </v-card-actions>
      </v-card>
    </v-form>
  </v-container>
</template>

<script setup lang="ts">
import { ref, reactive, onMounted, computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useUserStore } from '@/stores/user'
import { useFormValidation } from '@/composables/useFormValidation'
import { useApiError } from '@/composables/useApiError'
import AppHeader from '@/components/common/AppHeader.vue'
import LoadingSpinner from '@/components/common/LoadingSpinner.vue'
import ErrorMessage from '@/components/common/ErrorMessage.vue'
import { required, maxLength, email as emailRule, alphaNum } from '@/utils/validationRules'

const route = useRoute()
const router = useRouter()
const userStore = useUserStore()
const { handleApiError } = useApiError()

const isEditMode = computed(() => !!route.params.userId)
const isSubmitting = ref(false)
const loading = computed(() => userStore.loading)
const error = computed(() => userStore.error)
const formRef = ref()

const form = reactive({
  userId: '',
  userName: '',
  email: '',
  deleted: false,
})

const validationRules = {
  userId: [required('ユーザーID'), maxLength('ユーザーID', 20), alphaNum('ユーザーID')],
  userName: [required('ユーザー名'), maxLength('ユーザー名', 50)],
  email: [required('メールアドレス'), maxLength('メールアドレス', 100), emailRule()],
}

const { validateForm, getFieldError, touchField, resetValidation } = useFormValidation()

const fetchUserIfEditMode = async () => {
  if (isEditMode.value && typeof route.params.userId === 'string') {
    await userStore.fetchUserById(route.params.userId)
    if (userStore.currentUser) {
      form.userId = userStore.currentUser.userId
      form.userName = userStore.currentUser.userName
      form.email = userStore.currentUser.email
      form.deleted = userStore.currentUser.deleted
    }
  } else {
    form.userId = ''
    form.userName = ''
    form.email = ''
    form.deleted = false
  }
  resetValidation()
}

onMounted(fetchUserIfEditMode)

const onSubmit = async () => {
  if (!validateForm(form, validationRules)) return
  isSubmitting.value = true
  try {
    if (isEditMode.value) {
      await userStore.updateUser(form.userId, {
        userName: form.userName,
        email: form.email,
        deleted: form.deleted,
      })
      router.push(`/users/${form.userId}`)
    } else {
      await userStore.createUser({
        userName: form.userName,
        email: form.email,
        deleted: form.deleted,
      })
      router.push('/')
    }
  } catch (e) {
    handleApiError(e)
  } finally {
    isSubmitting.value = false
  }
}

const onCancel = () => {
  if (isEditMode.value) {
    router.push(`/users/${form.userId}`)
  } else {
    router.push('/')
  }
}
</script>

<style scoped></style>
