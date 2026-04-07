<script setup>
const item = defineProps({
  name: String,
  price: Number,
  discount: Number,
  cat: String,
  desc: String,
  imageLink: {
    type: String,
    default: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQeG8eNGIrLcY_4JsLdQS_GmbtCrsh-PvXWaQ&s'
  },
})
</script>
<template>
  <div class="card bg-base-100 w-72 shadow-sm m-4">
  <figure class="h-48  overflow-hidden">
    <img
      loading="lazy"
      :src="item.imageLink"
      class="hover:scale-110 duration-300 ease-in-out "
      :alt="item.name.toLowerCase()" />
  </figure>
  <div class="card-body">
    <h2 class="card-title">
      {{item.name}}
      <div v-if="item.discount" class="badge badge-secondary">{{ `-${item.discount}%` }}</div>
    </h2>
    <del v-if="item.discount">{{ `Rp${item.price.toLocaleString('id', 'ID')}` }}</del>
    <h3 class="font-bold text-xl ">{{ `Rp${(item.price - (item.price*item.discount/100)).toLocaleString('id','ID')}` }}</h3>
    <p>{{item.desc.substring(0,100) + '...'}}</p>
    <div class="card-actions justify-end">
      <div class="badge badge-outline">{{item.cat}}</div>
    </div>
  </div>
</div>
</template>
<style scoped></style>
