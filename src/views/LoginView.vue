<script setup>
import { useAuthStore } from '@/stores/auth';
import { reactive,ref } from 'vue';
import { useRouter } from 'vue-router';


const auth = useAuthStore()
const router = useRouter()
const isLoading = ref(false)

const form = reactive({
  email: '',
  pass: ''
})

const handleLogin = async () => {
  isLoading.value = true

  try {
    await auth.signIn(form.email, form.pass)

    console.log("Data Profil di Store:", auth.profile)
    console.log("Status Admin:", auth.profile?.is_admin)


    if (auth.profile?.is_admin) {
      router.push('/admin')
    } else {
      alert('Anda bukan Admin!')
      router.push('/')
    }
  } catch (error) {
    alert('Gagal Login: ' + error.message)
  } finally {
    isLoading.value = false
  }
}


</script>
<template>
<form @submit.prevent="handleLogin" class="md:w-min p-8 border rounded-box mx-auto items-center grid justify-center">
    <legend class="text-xl fieldset-legend font-bold">Welcome back</legend>

    <div class="grid gap-1.5 mt-4">
      <label for="label" class="">Email</label>
      <input required v-model="form.email" type="email" class="input input-md md:w-lg">

      <label for="label" class="">Password</label>
      <input required v-model="form.pass" type="password" class="input input-md md:w-lg">
    </div>
       <button type="submit" value="Submit" class="btn btn-info mt-8">Login
      <span v-show="isLoading" class="loading loading-spinner text-base"></span>
    </button>
  </form>
</template>
<style></style>
