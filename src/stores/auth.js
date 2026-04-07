import { defineStore } from "pinia";
import { supabase } from "@/lib/supabase";
import { ref } from "vue";

export const useAuthStore = defineStore('auth', ()=>{

  const user = ref(null)
  const profile = ref(null)

  //untuk sign up
  const signUp = async(fullName, email, password, address)=> {
    const {data,error} = await supabase.auth.signUp({email, password})
    if(error) throw error.message

    const {error: profileError} = await supabase.from('profiles').insert([{
      id_user: data.user.id,
      full_name: fullName,
      address : address,
      is_admin : false
    }])

    if(profileError) throw profileError
    return data
  }

  const signIn = async(email,password) => {
    const {data, error} = await supabase.auth.signInWithPassword({email, password})
    if(error) throw error

    user.value = data.user
    await fetchProfile(data.user.id)
    return data
  }

  const fetchProfile = async (userId) => {
    const {data, error} = await supabase.from('profiles').select('*').eq('id_user', userId).single()
    if(!error) profile.value = data
  }

  const logout = async () => {
    await supabase.auth.signOut()
    user.value = null
    profile.value = null
  }

  return{ signUp, signIn, fetchProfile, logout, user, profile }
})
