<template>
  <div>
    <UserNavbar></UserNavbar>
      <Alert></Alert>
      <div class="container">
        <div style="height: 150px"></div>
        <div id="v-content" v-bind:style="{minHeight: Height+'px'}">
          <!-- <router-view :key="$route.path"></router-view> -->
          <router-view></router-view>
        </div>
        <div class="top mousePointer" :class="{'top_show': isScrolled}" @click="goToTop">
          <img width="31" height="49" src="@/assets/icon_top.png" alt=""/>
        </div>
        <div class="coupon mousePointer btn_shake" :class="{'top_show': isScrolled}" @click="openCouponModal">
          <img width="100" height="100" src="@/assets/Coupon-High-Quality-PNG.png" alt=""/>
        </div>
      </div>
    <div class="modal fade" id="promoModal" tabindex="-1" role="dialog" aria-labelledby="exampleModalLabel" aria-hidden="true">
      <CouponModal></CouponModal>
    </div>
    <UserFooter></UserFooter>
    </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import UserNavbar from './UserNavbar.vue'
import UserFooter from './UserFooter.vue'
import Alert from './AlertMessage.vue'
import CouponModal from './CouponModal.vue'
import { showModal } from '../utils/modal'

const Height = ref(0)
const isScrolled = ref(false)

function goToTop () {
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

function openCouponModal () {
  showModal('promoModal')
}

function handleScroll () {
  isScrolled.value = window.scrollY > 150
}

function handleResize () {
  Height.value = document.documentElement.clientHeight - 300
}

onMounted(() => {
  handleScroll()
  window.addEventListener('scroll', handleScroll)
  window.addEventListener('resize', handleScroll)
  // 动态设置内容高度 让footer始终居底   header+footer的高度是190
  handleResize()
  // 监听浏览器窗口变化
  window.addEventListener('resize', handleResize)
})

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll)
  window.removeEventListener('resize', handleScroll)
  window.removeEventListener('resize', handleResize)
})
</script>

<style scoped src="../assets/css/index.css">

</style>
