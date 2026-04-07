<script setup>
import { ref } from 'vue';

const count = ref(0)
const addCart = ()=> {
  count.value++
}
</script>
<template>
<div id="navbar">
<div id="logo">
  <p>NOT <span>FOR SALE</span></p>
</div>
<div id="navLink">
  <!-- <div v-show="isMobile"></div> its for hamburger menu -->
  <div id="wrapItem">
    <span class="item">Home</span>
    <span class="item">Collection</span>
    <span class="item">Brands</span>
    <span class="item">Sale</span>
  </div>
</div>
<button @click="addCart" id="cartBtn">Cart ({{ count }})</button>

</div>
</template>

<style scoped>
#navbar{
  display: flex;
  align-items: center;
  justify-content: space-between;
}
#item{
  background-color: aliceblue;
  width: 100%;
}
#logo {
  font-weight: 900;

  span{
    color: rgb(255, 62, 33);
  }
}

#wrapItem {
  display: flex;
  justify-content: space-evenly;

  .item{
    margin: auto 0.5rem;
  }
}

#cartBtn{
  background-color: crimson;
  color: white;
  padding: 0.5rem 0.8rem;
  border-radius: 20px;
  font-weight: 800;
}
</style>
