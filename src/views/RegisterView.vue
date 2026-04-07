<script setup>
import { reactive, ref } from 'vue';
import { useAuthStore } from '@/stores/auth';
import { useRouter } from 'vue-router';

const auth = useAuthStore()
const loading = ref(false)
const router = useRouter()

const form = reactive({
  name: '',
  email: '',
  pass: '',
  address: ''

})

const handleRegister = async ()=> {
  loading.value = true
  try {
    await auth.signUp(form.name, form.email, form.pass, form.address)
    alert('Succesfully make your account!')
    router.push('/')
  } catch (error) {
    alert(error)
  } finally{
    loading.value = false
  }
}
</script>
<template>
  <form @submit.prevent="handleRegister" class="rounded-box border w-min p-8 mx-auto items-center grid justify-center">
    <legend class="text-xl fieldset-legend font-bold">Make an Account</legend>

    <div class="grid gap-1.5 mt-4">

      <label for="label" class="">Full Name</label>
      <input required v-model="form.name" type="text" class="input input-md md:w-lg">

      <label for="label" class="">Email</label>
      <input required v-model="form.email" type="email" class="input input-md md:w-lg">

      <label for="label" class="">Password</label>
      <input required v-model="form.pass" type="password" class="input input-md md:w-lg">

      <label for="label" class="">Address</label>
      <input required v-model="form.address" type="text" class="input input-md md:w-lg">

    </div>

    <button type="submit" value="Submit" :disabled="loading" class="btn btn-info md:mt-8">
      {{ loading ? 'Creating your account...' : 'Create Account' }}
      <span v-if="loading" class="loading loading-spinner text-base"></span>
    </button>


  </form>
</template>
<style></style>
