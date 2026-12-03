<template>
  <div>
    <nav class="navbar navbar-expand-lg navbar-light navbar-scroll fixed-top shadow-sm" :class="{'navbar-addStyle': isScrolled}">
      <div class="container">
        <router-link class="navbar-brand" to="/">
          <img height="50" class="" src="@/assets/logo2.png" @click="btnStatus = '/main'">
        </router-link>
        <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation" @click="navCollapseShadow">
          <span class="navbar-toggler-icon"></span>
        </button>
        <div class="collapse navbar-collapse" id="navbarSupportedContent" :class="{'shadow-sm': navCollapseShadowStatus}">
          <ul class="navbar-nav me-auto ms-3 justify-content-around">
            <li class="nav-item">
              <router-link class="nav-link px-3 h6" to="/category/women" :class="{'selected': btnStatus == 'women'}">
                WOMEN
              </router-link>
            </li>
            <li class="nav-item">
              <router-link class="nav-link px-3 h6" to="/category/men" :class="{'selected': btnStatus == 'men'}">
                MEN
              </router-link>
            </li>
            <li class="nav-item">
              <router-link class="nav-link px-3 h6" to="/category/kids" :class="{'selected': btnStatus == 'kids'}">
                KIDS
              </router-link>
            </li>
            <li class="nav-item">
              <router-link class="nav-link px-3 h6" to="/category/baby" :class="{'selected': btnStatus == 'baby'}">
                BABY
              </router-link>
            </li>
            <li class="nav-item">
              <router-link class="nav-link px-3 h6" to="/category/sports" :class="{'selected': btnStatus == 'sports'}">
                SPORTS
              </router-link>
            </li>
          </ul>
        </div>
      </div>
    </nav>
    <SearchInput class="set-position-si" :class="searchInputClass"></SearchInput>
    <CartAndPay class="set-position-cp" :class="isScrolled ? 'top20' : 'top35'"></CartAndPay>
  </div>
</template>
<script setup>
import { ref, computed, watch, onMounted, onUnmounted } from 'vue'
import { useRoute } from 'vue-router'
import { Collapse } from 'bootstrap'
import SearchInput from './SearchInput.vue'
import CartAndPay from './CartAndPay.vue'
import { useCartStore } from '../stores/cart'

const route = useRoute()
const cartStore = useCartStore()

const btnStatus = ref(route.path.split('/category/').join(''))
console.log('btnStatus', btnStatus.value)
const navCollapseShadowStatus = ref(false)
const isScrolled = ref(false)

// SearchInput 位置：購物車有商品時加 right100 位移；捲動超過 150 時 top35 -> top20
const searchInputClass = computed(() => ({
  right100: cartStore.count !== 0,
  top20: isScrolled.value,
  top35: !isScrolled.value
}))

function navCollapseShadow () {
  navCollapseShadowStatus.value = !navCollapseShadowStatus.value
}

function handleScrollResize () {
  isScrolled.value = window.scrollY > 150
}

watch(route, () => {
  btnStatus.value = route.params.productCategory || ''
  const collapseEl = document.getElementById('navbarSupportedContent')
  const collapseInstance = collapseEl ? Collapse.getInstance(collapseEl) : null
  if (collapseInstance) collapseInstance.hide()
})

onMounted(() => {
  handleScrollResize()
  window.addEventListener('scroll', handleScrollResize)
  window.addEventListener('resize', handleScrollResize)
})

onUnmounted(() => {
  window.removeEventListener('scroll', handleScrollResize)
  window.removeEventListener('resize', handleScrollResize)
})
</script>
<style scoped src="../assets/css/UserNavbar.css">
</style>
