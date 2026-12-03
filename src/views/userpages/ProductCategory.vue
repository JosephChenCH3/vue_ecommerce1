<template>
  <div>
    <Loading :active="isLoading" />
    <div class="row">
      <div class="sidebar-sticky col-md-2 col-sm-12 col-xs-12 make-me-sticky accordion mousePointer" id="sidebar">
        <div class="col-md-12 col-sm-4 col-xs-4 mb-2 hideobj" v-for="itemt in getTypeItem" :key="itemt.id">
          <div class="collapsed" data-bs-toggle="collapse" :data-bs-target="`#${itemt.id}`" aria-expanded="true" :aria-controls="itemt.id">
              <i class="fas fa-tshirt light300 px-1"></i>
              <span class="text-muted">{{ itemt.type }}</span>
          </div>
          <ul class="nav flex-column collapse" :id="itemt.id" aria-labelledby="headingOne" data-bs-parent="#sidebar">
            <li class="nav-item col-lg-12 seriesStyle" v-for="items in getSeriesItem" :key="items.id">
              <a class="ms-3" href="#" @click.prevent="getSeries(items.series)" v-if="items.type == itemt.type">
                {{ items.series }}
              </a>
            </li>
          </ul>
        </div>
        <div class="container mb-3 hideobj-md showobj">
          <select class="form-select" id="inputGroupSelect01" @change="onSeriesSelectChange">
            <optgroup value="${itemt.id}-sm" v-for="itemt in getTypeItem" :key="`${itemt.id}-sm`">
              <option disabled>{{ itemt.type }}</option>
              <option :value="items.series" v-for="items in getSeriesItem" :key="`${items.id}-sm`" v-show="items.type == itemt.type">
                {{ items.series }}
              </option>
            </optgroup>
          </select>
        </div>
      </div>
      <div class="col-md-10 col-sm-12 px-3 ms-auto">
        <div class="card me-auto" style="margin-bottom: 30px;">
          <img v-if="currentPath.name != 'Search'" :src="categoryImage(currentPath.params.productCategory)" class="card-img-top" alt="...">
          <img v-if="currentPath.name == 'Search'" src="@/assets/categorypic/search.jpg" class="card-img-top" alt="...">
        </div>
        <div class="h4" style="margin-bottom: 30px;" v-if="currentPath.name == 'Search'">
          搜尋結果：
          <span v-if="products.length ==0">無此商品</span>
        </div>
        <div class="row">
          <div class="col-lg-3 col-md-6 col-sm-6" v-for="item in productsInfiniteScroll" :key="item.id" style="margin-bottom: 30px;">
            <div class="card shadow-sm border-2">
              <div class="image-rwd mousePointer" :style="{ backgroundImage: `url(${ item.imageUrl })` }" @click="goProductDetail(item)"></div>
              <div class="card-body">
                <div class="text-dark text-center mousePointer" style="height: 42px" @click="goProductDetail(item)">
                  <span class="badge rounded-pill ms-2 text-white bg-danger" v-if="item.stock < 5">熱銷</span>
                  {{ item.title }}
                </div>
                <div class="text-center mb-2">
                  <div class="d-inline" v-if="!item.price">{{ currency(item.origin_price) }}</div>
                  <del class="d-inline" v-if="item.price">{{ currency(item.origin_price) }}</del>
                  <div class="d-inline ms-2" :class="{ 'text-danger': item.origin_price }" v-if="item.price">NT{{ currency(item.price) }}</div>
                </div>
                <div class="text-center">
                  <button type="button" class="btn btn-outline-danger btn-sm col-6" v-if="item.stock != 0" @click.prevent="addCartToLS(item)">
                    <i class="fas fa-spinner fa-pulse" v-if="status.cartId == item.id"></i>
                    <i class="fas fa-cart-plus" v-if="status.cartId != item.id"></i>
                  </button>
                  <button type="button" class="btn btn-outline-danger btn-sm col-6" v-if="item.stock == 0">
                    已售完
                  </button>
                </div>
              </div>
            </div>
          </div>
          <div class="col-md-12 text-center text-lativbg" v-if="products.length > productsInfiniteScrollCount">
            <i class="fas fa-chevron-down fa-2x arrow-animate"></i>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive, computed, watch, onUnmounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import Loading from 'vue-loading-overlay'
import http, { APIPATH, CUSTOMPATH } from '../../api/http'
import currency from '../../utils/currency'
import { useCartStore } from '../../stores/cart'
import { useMessageStore } from '../../stores/message'

const route = useRoute()
const router = useRouter()
const cartStore = useCartStore()
const messageStore = useMessageStore()

// Vite equivalent of the old dynamic require(`@/assets/categorypic/<name>.jpg`)
const categoryImages = import.meta.glob('../../assets/categorypic/*.jpg', { eager: true, import: 'default' })
function categoryImage (name) {
  return categoryImages[`../../assets/categorypic/${name}.jpg`]
}

const products = ref([])
const productsInfiniteScrollCount = ref(4)
const productsOriginal = ref([])
const productsGetCategory = ref([])
const currentPath = ref({})
const isLoading = ref(false)
const status = reactive({
  loading: false,
  cartId: ''
})

function getCategory () {
  let array = []
  let value = ''
  if (currentPath.value.name !== 'Search') {
    value = currentPath.value.params.productCategory
    array = productsOriginal.value.filter((element) => {
      return (element.category === value) && (element.is_enabled === 1)
    })
  } else {
    value = currentPath.value.params.searchStr
    array = productsOriginal.value.filter((element) => {
      return ((element.title.indexOf(value) !== -1) || (element.category === value) || (element.type.indexOf(value) !== -1) || (element.series.indexOf(value) !== -1)) && (element.is_enabled === 1)
    })
  }
  productsGetCategory.value = Object.assign([], array)
  products.value = productsGetCategory.value
}

function getSeries (item) {
  productsInfiniteScrollCount.value = 4
  document.body.scrollTop = 0
  document.documentElement.scrollTop = 0
  let array = productsGetCategory.value.filter((element) => {
    if (element.series === item) {
      return true
    }
  })
  products.value = array
  console.log(products.value, array, productsGetCategory.value)
}

function filterSideBtn (value) {
  if (currentPath.value.name !== 'Search') {
    const set = new Set()
    let array = productsGetCategory.value.filter((element) => {
      if (element[value]) {
        return !set.has(element[value]) ? set.add(element[value]) : false
      }
    })
    return array
  }
}

function addCartToLS (item, qty = 1) {
  status.cartId = item.id
  const added = cartStore.addItem(item, qty)
  if (added) {
    messageStore.push('已加入購物車', 'success')
  } else {
    messageStore.push('購物車內已有此商品', 'warning')
  }
  status.cartId = ''
}

function goProductDetail (item) {
  router.push(`/product-detail/${item.id}`)
}

function scrollToLoading () {
  const scrollTop = window.scrollY || document.documentElement.scrollTop
  const height = document.body.offsetHeight - window.innerHeight
  if ((scrollTop + 100) > height) {
    productsInfiniteScrollCount.value = productsInfiniteScrollCount.value + 4
  }
}

function debounce (func, delay) {
  var timer = null
  return function () {
    var context = this
    var args = arguments
    clearTimeout(timer)
    timer = setTimeout(function () {
      func.apply(context, args)
    }, delay)
  }
}

// Native replacement for $('#inputGroupSelect01').change(...): the original
// read the text of the selected option's inner <a> (the series name); the
// options now bind :value to the series name, so e.target.value is equivalent.
function onSeriesSelectChange (e) {
  getSeries(e.target.value)
}

const getTypeItem = computed(() => {
  return filterSideBtn('type')
})

const getSeriesItem = computed(() => {
  return filterSideBtn('series')
})

const productsInfiniteScroll = computed(() => {
  const array = Object.assign([], products.value)
  return array.splice(0, productsInfiniteScrollCount.value)
})

watch(route, () => {
  isLoading.value = true
  currentPath.value = route
  productsInfiniteScrollCount.value = 4
  getCategory()
  isLoading.value = false
})

// created equivalent
let scrollHandler = null
currentPath.value = route
const api = `${APIPATH}/api/${CUSTOMPATH}/products/all`
isLoading.value = true
http.get(api).then((response) => {
  console.log('getProducts', response.data)
  productsOriginal.value = response.data.products
  isLoading.value = false
}).then(() => {
  getCategory()
}).then(() => {
  if (products.value.length > productsInfiniteScrollCount.value) {
    scrollHandler = debounce(scrollToLoading, 300)
    window.addEventListener('scroll', scrollHandler)
  } else {
    console.log('stop scroll', products.value.length, productsInfiniteScrollCount.value)
  }
})

onUnmounted(() => {
  if (scrollHandler) {
    window.removeEventListener('scroll', scrollHandler)
  }
})
</script>
<style scoped src="@/assets/css/ProductCategory.css">

</style>
