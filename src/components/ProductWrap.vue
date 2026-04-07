<script setup>
import { ref } from 'vue'
const props = defineProps({
  isWrapperCard: Boolean,
})

import { onMounted } from 'vue'
import CardProduct from './CardProduct.vue'
import { useProductStore } from '@/stores/product'
const listProduct = useProductStore()
const isCheked = ref(false)

const emit = defineEmits(['editProduct'])
const getId = (item) => {
   emit('editProduct', item)
}

onMounted(listProduct.fetchProduct)
</script>
<template>
  <span
    v-if="listProduct.isLoading"
    class="h-screen mx-auto flex w-36 loading loading-dots loading-xl"
  ></span>

  <div v-if="!props.isWrapperCard">
    <div class="overflow-x-auto">
      <table class="table">
        <!-- head -->
        <thead>
          <tr>
            <th>
              <label>
                <input type="checkbox" class="checkbox" @click="()=> {isCheked = !isCheked}" />
              </label>
            </th>
            <th class="w-min">Name</th>
            <th class="w-min">Sizes & Stock</th>
            <th class="w-min">Price & Discount</th>
            <th class="w-min">Category</th>
            <th class="w-min">Action</th>
          </tr>
        </thead>
        <tbody>
          <!-- row 1 -->
          <tr v-for="item in listProduct.products" :key="item.id_product">
            <th>
              <label>
                <input type="checkbox" :checked="isCheked" class="checkbox" />
              </label>
            </th>
            <td>
              <div class="flex items-center gap-3">
                <div class="avatar">
                  <div class="mask mask-squircle h-12 w-12">
                    <img :src="item.imageLink" :alt="item.name" />
                  </div>
                </div>
                <div>
                  <div class="font-bold">{{ item.name }}</div>
                  <div class="text-sm opacity-50">{{ item.id_product }}</div>
                </div>
              </div>
            </td>
            <td>
              <span v-for="(v, index) in item.variant_product" :key="index" class="badge badge-ghost m-4 badge-sm">{{`${v.variant_name} (${v.variant_stock})`}}</span>
            </td>
            <td class="font-bold">
              <span class="font-medium opacity-85" >{{ item.price.toLocaleString('id', 'ID')
                }}<i class="badge badge-secondary m-2 font-bold opacity-100">{{ item.discount }}%</i></span
              >
              <br />
              {{ (item.price - (item.price * item.discount) / 100).toLocaleString('id', 'ID') }}
            </td>
            <th>{{item.category}}</th>
            <th>
              <button class="btn btn-ghost btn-xs">Details</button>
              <button class="btn btn-success btn-xs" type="button" @click="getId(item)"> Edit</button>
            </th>
          </tr>
        </tbody>
      </table>
    </div>
  </div>

  <div v-if="props.isWrapperCard">
    <div
      v-if="!listProduct.isLoading"
      id="cardWrapper"
      class="flex flex-wrap justify-center-safe md:justify-start"
    >
      <CardProduct
        v-for="item in listProduct.products"
        :key="item.id_product"
        :name="item.name"
        :price="item.price"
        :discount="item.discount"
        :cat="item.category"
        :desc="item.desk"
        :imageLink="item.imageLink"
      ></CardProduct>
    </div>
  </div>
</template>
<style scoped>
  th, td {
    height: auto;
  }
</style>
