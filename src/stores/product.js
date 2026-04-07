import { supabase } from '@/lib/supabase'
import { defineStore } from 'pinia'
import { computed, ref } from 'vue'

export const useProductStore = defineStore('products', () => {
const products = ref(null)
const isLoading = ref(false)

  const addProduct = async (produk, myVariant) => {

    try {
      const { data: dataProduct,error } = await supabase.from('products').insert(produk).select().single()
      if(error) throw error.message

      const variantToInsert = myVariant.map(v=>({
        id_product: dataProduct.id_product,
        variant_name: v.varian,
        variant_stock: v.stok
      }))

      const {error: varianError} = await supabase.from('variant_product').insert(variantToInsert)

      if(varianError) throw varianError

      fetchProduct()

    } catch (error) {
      alert(error)
    }
  }

  const fetchProduct = async() => {
    try{
    isLoading.value = true
    const {data: productsData, error} = await supabase.from('products').select(`*, variant_product (
        variant_name,
        variant_stock
      )`).order('created_at', {ascending: false})
    if(error) throw error
    products.value = productsData
    } catch (error) {
      alert(error)
    } finally {
      isLoading.value = false
    }
  }

  const deleteProduct = async () => {}

  return {
    addProduct, deleteProduct,fetchProduct, //function
     products, isLoading  //variabel
  }
})
