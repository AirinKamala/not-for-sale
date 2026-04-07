<script setup>
import ProductWrap from '@/components/ProductWrap.vue'
import { supabase } from '@/lib/supabase'
import { useProductStore } from '@/stores/product'
import ModalTemplate from '@/components/ModalTemplate.vue'
import { computed, ref } from 'vue'

const fileGambar = ref(null)
const products = useProductStore()
const newProduct = ref({
  name: '',
  price: 0,
  discount: 0,
  category: '',
  desk: '',
  imageLink: '',
})
const category = ['Meals', 'Lunch', 'Dessert']
const variant_name = ref('')
const variant_stock = ref(1)
const modalRef = ref(null)
const imglink = ref('')
const isUpload = ref('url')
const variants = ref([])
const isEdit = ref(false)
const idPassing = ref(null)

const handleChangeImage = (e) => {
  fileGambar.value = e.target.files[0]
}

const insertData = async () => {
  try {
    //logic get public link
    if (isUpload.value === 'upload') {
      if (!fileGambar.value) return alert('Input your product photos!')
      const imgName = `${Date.now()}_${fileGambar.value.name}`
      const { error } = await supabase.storage.from('products').upload(imgName, fileGambar.value)

      if (error) throw error.message

      const { data: linkData } = supabase.storage.from('products').getPublicUrl(imgName)
      const urlGambar = linkData.publicUrl

      newProduct.value.imageLink = urlGambar
    } else {
      newProduct.value.imageLink = imglink.value
    }
    //insert ke pinia
    products.addProduct(newProduct.value, variants.value)
  } catch (error) {
    alert(error.message)
  }
  cleanForm()
}

const editingForm = (item) => {
  isEdit.value = true
  newProduct.value = {
    name: item.name,
    price: item.price,
    discount: item.discount,
    category: item.category,
    desk: item.desk,
  }
  isUpload.value = 'url'
  imglink.value = item.imageLink
  variants.value = item.variant_product ? item.variant_product : []
  return (idPassing.value = item.id_product)
}

const dataEdit = computed(() => ({
  ...newProduct.value,
  imageLink: imglink.value,
}))

const editProducts = async () => {
  try {
    console.log('mulai edit')
    const { data, error } = await supabase
      .from('products')
      .update(dataEdit.value)
      .eq('id_product', idPassing.value)
      .select()
    console.log('selesai request')
    if (error) throw error

    const variantToInsert = variants.value.map((v) => ({
      id_product: idPassing.value,
      variant_name: v.varian,
      variant_stock: v.stok,
    }))

    const { error: varianError } = await supabase
      .from('variant_product')
      .update(variantToInsert)
      .eq('id_product', idPassing.value)

    if (varianError) throw varianError

    alert(JSON.stringify(data))
  } catch (error) {
    alert(error.message)
  }
  products.fetchProduct()
  isEdit.value = false
  cleanForm()
}

const cleanForm = () => {
  newProduct.value.name =
    newProduct.value.category =
    newProduct.value.desk =
    newProduct.value.desk =
    newProduct.value.imageLink =
      ''
  newProduct.value.price = newProduct.value.discount = 0
}

const addVariant = () => {
  if (variant_name.value.trim() == '') return alert('Isi data terlebih dahulu')
  variants.value.push({
    variant_name: variant_name.value,
    variant_stock: variant_stock.value,
  })
}
</script>

<template>
  <header class="flex justify-between items-center p-2 shadow-xs">
    <h1>Hii Admin!</h1>
    <button class="btn btn-error" @click="products.fetchProduct()">refresh</button>
  </header>

  <main class="mt-8">
    <legend class="fieldset-legend">Add Data Product:</legend>
    <form>
      <div class="fieldset pl-4 flex flex-wrap items-start">
        <div class="grid">
          <label for="title" class="label">Product Name:</label>
          <input required v-model="newProduct.name" type="text" class="input w-72" />
        </div>
        <div class="grid">
          <label for="sizes" class="label">Variant Product</label>

          <ModalTemplate ref="modalRef" :name-btn="'Add new variant'">
            <div class="fieldset">
              <h3>Add new variant</h3>
              <div class="grid">
                <label for="varName" class="label">Variant name</label>
                <input
                  required
                  v-model="variant_name"
                  id="varName"
                  type="text"
                  class="input w-72"
                />

                <label for="stokVar" class="label">Stock</label>
                <input
                  required
                  v-model="variant_stock"
                  id="stokVar"
                  type="number"
                  class="input w-72"
                />
              </div>

              <div
                v-for="(vari, index) in variants"
                :key="index"
                class="justify-between w-full items-center border-b p-2 flex"
              >
                <div class="flex justify-between w-72">
                  <span> {{ `Variant: ${vari.variant_name}` }}</span>
                  <span>{{ ` Stock: ${vari.variant_stock}` }}</span>
                </div>
                <button class="btn btn-error btn-sm" @click="variants.splice(index, 1)">X</button>
              </div>

              <button
                type="button"
                @click="
                  () => {
                    addVariant()
                    modalRef.value?.toggleButton()
                    variant_name = ''
                    variant_stock = 1
                  }
                "
                class="btn btn-info my-4"
              >
                Add variant
              </button>
            </div>
          </ModalTemplate>
        </div>

        <div class="grid">
          <label for="price" class="label">Price:</label>
          <input required v-model="newProduct.price" type="number" min="0" class="input w-72" />
        </div>

        <div class="grid">
          <label for="discount" class="label">Discount: (optional)</label>
          <input
            required
            v-model="newProduct.discount"
            type="number"
            min="0"
            max="99"
            class="input w-72"
          />
        </div>

        <div class="grid">
          <label for="description" class="label">Description</label>
          <textarea
            v-model="newProduct.desk"
            name="description"
            placeholder="Description goes here..."
            id=""
            minlength="100"
            class="textarea w-72"
          ></textarea>
        </div>

        <div class="grid">
          <label for="category" class="label">Category:</label>

          <select v-model="newProduct.category" name="category" class="select w-72" id="">
            <option value="" disabled selected>Select Category</option>
            <option v-for="(cat, index) in category" :key="index" :value="cat">{{ cat }}</option>
          </select>
        </div>

        <div class="grid">
          <div class="form-control flex items-center">
            <label for="photo" class="label">Product Photo:</label>
            <label class="label mx-2"
              ><input
                class="radio size-4"
                type="radio"
                name="imglink"
                v-model="isUpload"
                value="url"
              />Url</label
            >
            <label class="label mx-2"
              ><input
                class="radio size-4"
                type="radio"
                name="imglink"
                v-model="isUpload"
                value="upload"
              />Upload</label
            >
          </div>
          <div v-if="isUpload === 'url'" class="flex flex-wrap">
            <input
              required
              type="text"
              v-model="imglink"
              class="input w-72"
              placeholder="Input img url"
              id=""
            />
            <img :src="imglink" alt="" class="size-20 m-4" />
          </div>
          <div v-if="isUpload === 'upload'">
            <input
              required
              @change="handleChangeImage"
              accept="image/*"
              type="file"
              name=""
              class="file-input w-72 object-cover"
              id=""
            />
          </div>
        </div>
      </div>
      <button
        @click="isEdit ? editProducts() : insertData()"
        type="button"
        class="btn btn-success mx-auto mt-8 flex"
      >
        {{ isEdit ? 'Save Change' : 'Add Product' }}
      </button>
    </form>
  </main>

  <!-- search and filter  -->
  <div class="mt-8 justify-between flex">
    <label class="input mx-4">
      <svg class="h-[1em] opacity-50" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
        <g
          stroke-linejoin="round"
          stroke-linecap="round"
          stroke-width="2.5"
          fill="none"
          stroke="currentColor"
        >
          <circle cx="11" cy="11" r="8"></circle>
          <path d="m21 21-4.3-4.3"></path>
        </g>
      </svg>
      <input required type="search" placeholder="Search" />
    </label>

    <select name="filter" class="select mx-4" id="">
      <option value="" disabled selected>See with category</option>
      <option v-for="(cat, index) in category" :key="index" :value="cat">{{ cat }}</option>
    </select>
  </div>

  <ProductWrap @edit-product="editingForm" :isWrapperCard="false"></ProductWrap>
</template>
<style></style>
