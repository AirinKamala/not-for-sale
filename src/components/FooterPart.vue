<template>
  <footer>
    <div class="info">
      <div class="part">
        <h2>Not For Sale</h2>
        <span>Not For Sale</span>
        <span>Jln. diatas tanah dibawah langit, No. 7F</span>
        <span>noforsale@example.com</span>
        <span>021-xxx-xxx</span>
      </div>

      <div class="part">
        <h2>Not For Sale</h2>
        <span>Album</span>
        <span>Ep</span>
        <span>Single</span>
        <span>MV</span>
      </div>
      <div class="part">
        <h2>Not For Sale</h2>
        <span>Whatsapp</span>
        <span>Instagram</span>
      </div>
      
    </div>
    <div style="text-align: center">All right served</div>
  </footer>
</template>
<script setup></script>
<style scoped>
footer {
  background-color: rgb(211, 127, 116);
  font-size: 11pt;
  bottom: 0;
  padding: 0.3rem;
}

.info {
  display: flex;
  text-align: center;
  justify-content: space-evenly;
  margin-bottom: 1rem;

  .part {
    display: grid;
    width: 33%;
  }
}
</style>
