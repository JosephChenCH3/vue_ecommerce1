<template>
  <div>
    <div class="btn-group ms-3" v-if="cartsNum != 0">
      <button id="cartDropdownBtn" type="button" class="btn btn-sm btn-outline-danger dropdown-toggle fix-btn-sm" data-bs-toggle="dropdown" aria-haspopup="true" aria-expanded="false" @click="getCartFromLS">
        <i v-if="status.loading != 'cart'" class="fas fa-cart-arrow-down"></i>
        <i v-if="status.loading == 'cart'" class="fas fa-spinner fa-pulse"></i>
      </button>
      <div class="dropdown-menu dropdown-menu-end px-2 dropdown-cart-menu" @click.stop="">
        <div class="dropdown-cart-item px-0 d-flex" v-for="item in cartStore.items" :key="item.timestamp">
            <div class="d-inline co-pm col">{{ item.product.title }}</div>
            <div class="d-inline co-pm col-2 text-end">{{ item.qty }} /件</div>
            <div class="d-inline co-pm col-2">{{ currency(item.product.price * item.qty) }}</div>
            <div class="d-inline co-pm col-1 text-end mousePointer" @click="removeCartItemToSL(item)">
              <i v-if="status.itemId !== item.product.id" class="far fa-trash-alt"></i>
              <i v-if="status.itemId === item.product.id" class="fas fa-spinner fa-pulse"></i>
            </div>
        </div>
        <div class="dropdown-divider"></div>
        <div class="dropdown-cart-item h6 text-end" href="#">合計：{{ currency(cartStore.total) }}元</div>
      </div>
      <div class="red-dots" v-if="cartsNum != 0">{{ cartsNum }}</div>
      <button class="btn btn-sm btn-danger my-sm-0" v-if="cartsNum != 0" type="submit" @click="goToOrder">
        <i class="fas fa-dollar-sign"></i>結帳
      </button>
    </div>
  </div>
</template>

<script setup>
import { reactive, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { Dropdown } from 'bootstrap'
import http, { APIPATH, CUSTOMPATH } from '../api/http'
import currency from '../utils/currency'
import { useCartStore } from '../stores/cart'
import { useMessageStore } from '../stores/message'

defineProps({
  content: {
    type: [Object, Array, String],
    default: undefined
  }
})

const router = useRouter()
const cartStore = useCartStore()
const messageStore = useMessageStore()

const status = reactive({
  itemId: '',
  cartId: '',
  loading: ''
})

const cartsNum = computed(() => cartStore.count)

function getCartFromLS () {
  cartStore.loadFromStorage()
  console.log('cartStore.items', cartStore.items)
}

function removeCartItemToSL (item) {
  status.itemId = item.product.id
  console.log('item', item)
  cartStore.removeItem(item)
  messageStore.push(`已移除 ${item.product.title} 商品`, 'success')
  status.itemId = ''
}

function goToOrder () {
  const dropdownEl = document.getElementById('cartDropdownBtn')
  const dropdownInstance = dropdownEl ? Dropdown.getInstance(dropdownEl) : null
  if (dropdownInstance) dropdownInstance.hide()
  const api = `${APIPATH}/api/${CUSTOMPATH}/cart`
  const timestamp = Math.floor(Date.now())
  let count = 0
  const items = [...cartStore.items]
  items.forEach((element) => {
    const cart = {
      product_id: element.product.id,
      qty: element.qty
    }
    http.post(api, { data: cart }).then((response) => {
      console.log(response.data)
      if (response.data.success) {
        count++
      }
      if (items.length === count) {
        cartStore.clear()
        router.push(`/order/${timestamp}`)
      }
      status.cartId = ''
    })
  })
}

onMounted(() => {
  cartStore.loadFromStorage()
})
</script>

<style scoped src="../assets/css/CartAndPay.css">

</style>
