<template>
  <div>
    <div class="input-group input-group-sm">
      <input type="search" class="form-control input-width d-inline" placeholder="Search" aria-label="Search" v-model="searchValue" @keyup.enter="searchProduct">
        <button type="button" class="btn btn-sm btn-outline-secondary" style="width: 36px;" v-if="searchStatus == 'product'" @click="searchProduct">
          <i class="fas fa-search fa-lg"></i>
        </button>
        <button type="button" class="btn btn-sm btn-outline-secondary" style="width: 36px;" v-if="searchStatus == 'orderNum'" @click="searchProduct">
          <i class="fas fa-search fa-lg"></i>
        </button>
        <button type="button" class="btn btn-sm btn-outline-secondary dropdown-toggle dropdown-toggle-split" data-bs-toggle="dropdown" aria-haspopup="true" aria-expanded="false">
          <span class="visually-hidden">Toggle Dropdown</span>
        </button>
        <div class="dropdown-menu dropdown-menu-end dropdown-search-menu">
          <a class="dropdown-item dropdown-search-item text-center" href="#" @click.prevent="searchStatus='product'">搜尋產品</a>
          <a class="dropdown-item dropdown-search-item text-center" href="#" @click.prevent="searchStatus='orderNum'">搜尋訂單</a>
        </div>
    </div>
  </div>
</template>
<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useMessageStore } from '../stores/message'

const router = useRouter()
const messageStore = useMessageStore()

const searchValue = ref('')
const searchStatus = ref('product')

function searchProduct () {
  const str = searchValue.value
  console.log(str)
  if (str.trim() === '') {
    if (searchStatus.value === 'product') {
      messageStore.push(`請輸入商品名稱`, 'danger')
    } else {
      messageStore.push(`請輸入訂單編號`, 'danger')
    }
    return
  }
  if (searchStatus.value === 'product') {
    router.push(`/search/${searchValue.value}`)
  } else if (searchStatus.value === 'orderNum') {
    router.push(`/order-check/${searchValue.value}`)
  }
  console.log('searchValue', searchValue.value, searchStatus.value)
  searchValue.value = ''
}
</script>
<style scoped src="../assets/css/SearchInput.css">
</style>
