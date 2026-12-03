<template>
  <div>
    <Loading :active="isLoading" />
    <div class="row mt-4">
      <div class="col-md-4 mb-4" v-for="item in products" :key="item.id">
        <div class="card border-0 shadow-sm">
          <div style="height: 150px; background-size: cover; background-position: center" :style="{ backgroundImage: `url(${ item.imageUrl })` }">
          </div>
          <div class="card-body">
            <span class="badge bg-secondary float-end ms-2">{{ item.category }}</span>
            <h5 class="card-title">
              <a href="#" class="text-dark">{{ item.title }}</a>
            </h5>
            <p class="card-text">{{ item.content }}</p>
            <div class="d-flex justify-content-between align-items-baseline">
              <!-- <div class="h5">2,800 元</div> -->
              <del class="h6" v-if="!item.price">原價 {{ currency(item.origin_price) }} 元</del>
              <del class="h6" v-if="item.price">原價 {{ currency(item.origin_price) }} 元</del>
              <div class="h5" v-if="item.price">現在只要 {{ currency(item.price) }} 元</div>
            </div>
          </div>
          <div class="card-footer d-flex">
            <button type="button" class="btn btn-outline-secondary btn-sm" @click.prevent="getProduct(item.id)">
              <i class="fas fa-spinner fa-pulse" v-if="item.id===status.itemId"></i>
              查看更多
            </button>
            <button type="button" class="btn btn-outline-danger btn-sm ms-auto" @click.prevent="addCart(item.id)">
              <i class="fas fa-spinner fa-pulse" v-if="item.id===status.cartId"></i>
              加到購物車
            </button>
          </div>
        </div>
      </div>
    </div>
    <Pagecomponent :content="pagenation" @getPagenationOut="getProducts"></Pagecomponent>
    <div class="my-5 container col-6" v-if="carts.total != 0">
      <div class="card border-0 shadow-sm">
        <div class="pt-3" style="height: 25px; background-size: cover; background-position: center">
          <h5 class="text-dark text-center">購物清單</h5>
        </div>
        <div class="card-body">
          <table class="table">
            <thead>
              <td>品名</td>
              <td width="70">數量</td>
              <td width="80">單價</td>
              <td width="80">小計</td>
              <td width="50"></td>
            </thead>
            <tbody>
              <tr v-for="item in carts.carts" :key="item.id">
                <td class="align-middle">
                  {{ item.product.title }}
                  <div class="text-success" v-if="item.coupon">已套用優惠券</div>
                </td>
                <td class="align-middle">{{ item.qty }} / 件</td>
                <td class="align-middle">{{ currency(item.product.price) }}</td>
                <td class="align-middle">{{ currency(item.product.price * item.qty) }}</td>
                <td class="align-middle">
                  <button @click.prevent="removeCartItem(item)" class="btn btn-outline-danger">
                    <i v-if="status.itemId !== item.id" class="far fa-trash-alt"></i>
                    <i v-if="status.itemId === item.id" class="fas fa-spinner fa-pulse"></i>
                  </button>
                </td>
              </tr>
              <tr class="text-primary text-end">
                <td colspan="4" class="align-middle">
                  <h5>總計：{{ currency(carts.total) }}元</h5>
                </td>
              </tr>
              <tr class="text-success text-end" v-if="carts.total !== carts.final_total">
                <td colspan="4" class="align-middle">
                  <h5>折扣價：{{ currency(carts.final_total) }}元</h5>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
        <div class="input-group mb-3 col-12">
          <input type="text" class="form-control" placeholder="請輸入優惠代碼" aria-label="" aria-describedby="button-addon2" v-model="coupon">
          <button class="btn btn-outline-secondary" type="button" id="button-addon2" @click.prevent="addCouponCode">
            <i class="fas fa-spinner fa-pulse" v-if="status.loading == 'couponLoading'"></i>
            套用
          </button>
        </div>
      </div>
    </div>
    <div class="my-5 container col-6">
      <div class="card border-0 shadow-sm bg-light">
        <div class="pt-3" style="height: 25px; background-size: cover; background-position: center">
          <h5 class="text-dark text-center">訂購人資訊</h5>
        </div>
        <!-- vee-validate -->
        <Form class="mt-5 pb-3 col-md-12" @submit="creatOrder" @invalid-submit="onInvalidSubmit">
          <!-- vee-validate -->
          <div>
            <label for="useremail">Email</label>
            <Field name="email" rules="required|email" class="form-control" v-model="form.user.email" id="useremail" placeholder="請輸入姓名" />
            <ErrorMessage name="email" as="p" class="text-danger" />
          </div>
          <div>
            <label for="username">收件人姓名</label>
            <Field name="收件人姓名" rules="required" class="form-control" v-model="form.user.name" id="username" placeholder="請輸入姓名" />
            <ErrorMessage name="收件人姓名" as="p" class="text-danger" />
          </div>
          <div>
            <label for="usertel">收件人電話</label>
            <Field name="收件人電話" rules="required" class="form-control" v-model="form.user.tel" id="usertel" placeholder="請輸入電話" />
            <ErrorMessage name="收件人電話" as="p" class="text-danger" />
          </div>
          <div>
            <label for="useraddress">收件人地址</label>
            <Field name="收件人地址" rules="required" class="form-control" v-model="form.user.address" id="useraddress" placeholder="請輸入地址" />
            <ErrorMessage name="收件人地址" as="p" class="text-danger" />
          </div>
          <!-- vee-validate -->
          <div class="mb-3">
            <label for="comment">留言</label>
            <textarea name="" id="comment" class="form-control" cols="30" rows="10" v-model="form.message"></textarea>
          </div>
          <hr>
          <div>
            <div>付款方式</div>
            <div class="form-check form-check-inline">
              <Field name="付款方式" rules="required" type="radio" class="form-check-input" id="radio1" v-model="form.user.payment_method" value="刷卡" />
              <label class="form-check-label align-middle" for="radio1">刷卡</label>
            </div>
            <div class="form-check form-check-inline">
              <Field name="付款方式" rules="required" type="radio" class="form-check-input" id="radio2" v-model="form.user.payment_method" value="超商取貨" />
              <label class="form-check-label align-middle" for="radio2">超商取貨</label>
            </div>
            <div class="form-check form-check-inline">
              <Field name="付款方式" rules="required" type="radio" class="form-check-input" id="radio3" v-model="form.user.payment_method" value="貨到付款" />
              <label class="form-check-label align-middle" for="radio3">貨到付款</label>
            </div>
            <p class="text-success">您選擇的付款方式： {{form.user.payment_method}} </p>
            <ErrorMessage name="付款方式" as="p" class="text-danger" />
          </div>
          <div class="text-end">
            <button class="btn btn-danger">
              <i class="fas fa-spinner fa-pulse" v-if="status.loading == 'orderLoading'"></i>
              送出訂單
            </button>
          </div>
        </Form>
        <!-- vee-validate -->
      </div>
    </div>
    <!-- modal -->
    <div class="modal fade" id="productModal" tabindex="-1" role="dialog" aria-labelledby="exampleModalLabel" aria-hidden="true">
      <div class="modal-dialog" role="document">
        <div class="modal-content border-0">
          <div class="modal-header">
            <h5 class="modal-title" id="exampleModalLabel">
              <span>{{ product.title }}</span>
            </h5>
            <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close">
            </button>
          </div>
          <div class="modal-body">
            <div class="col-sm-12 ms-auto me-auto">
              <img alt="" class="img-fluid" :src="product.imageUrl">
              <blockquote class="blockquote mt-3">
                <p class="mb-0">{{ product.content }}</p>
                <footer class="blockquote-footer text-end">{{ product.description }}</footer>
              </blockquote>
              <div class="d-flex justify-content-between align-items-baseline">
                <del class="h4" v-if="!product.price">{{ currency(product.origin_price) }}元</del>
                <del class="h6" v-if="product.price">原價{{ currency(product.origin_price) }}元</del>
                <div class="h4" v-if="product.price">特價{{ currency(product.price) }}元</div>
              </div>
              <select name="" class="form-control mt-3" v-model="quantity">
                <option v-for="num in 10" :value="num" :key="num">
                  選購 {{num}} {{ product.unit }}
                </option>
              </select>
            </div>
          </div>
          <div class="modal-footer">
            <div class="text-muted text-nowrap me-3">
              小計 <strong>{{ currency(quantity * product.price) }}</strong> 元
            </div>
            <button type="button" class="btn btn-primary" @click.prevent="addCart(product.id, quantity)">
              <i class="fas fa-spinner fa-pulse" v-if="product.id===status.cartId"></i>
              加入購物車
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
<script setup>
import { ref, reactive } from 'vue'
import { useRouter } from 'vue-router'
import Loading from 'vue-loading-overlay'
import { Form, Field, ErrorMessage } from 'vee-validate'
import Pagecomponent from '../../components/PageComponent.vue'
import http, { APIPATH, CUSTOMPATH } from '../../api/http'
import currency from '../../utils/currency'
import { showModal, hideModal } from '../../utils/modal'
import { useMessageStore } from '../../stores/message'

const messageStore = useMessageStore()
const router = useRouter()

const products = ref([])
const quantity = ref(1)
const product = ref({})
const pagenation = ref({})
const isLoading = ref(false)
const status = reactive({
  itemId: '',
  cartId: '',
  loading: ''
})
const carts = ref({})
const coupon = ref('')
const form = reactive({
  user: {
    name: '',
    email: '',
    tel: '',
    address: '',
    payment_method: ''
  },
  message: ''
})

function getProducts (page = 1) {
  const api = `${APIPATH}/api/${CUSTOMPATH}/products?page=${page}`
  isLoading.value = true
  status.fileUploading = true
  http.get(api).then((response) => {
    console.log('getProducts', response.data)
    isLoading.value = false
    products.value = response.data.products
    pagenation.value = response.data.pagination
  })
}

function getProduct (id) {
  const api = `${APIPATH}/api/${CUSTOMPATH}/product/${id}`
  status.itemId = id
  http.get(api).then((response) => {
    console.log('getProduct', response.data)
    product.value = response.data.product
    showModal('productModal')
    status.itemId = ''
  })
}

function addCart (id, qty = 1) {
  const api = `${APIPATH}/api/${CUSTOMPATH}/cart`
  const cart = {
    product_id: id,
    qty
  }
  console.log('id', id, 'qty', qty)
  status.cartId = id
  http.post(api, { data: cart }).then((response) => {
    console.log('addCart', response.data)
    getCart()
    hideModal('productModal')
    messageStore.push(response.data.message, 'success')
    status.cartId = ''
  })
}

function getCart () {
  const api = `${APIPATH}/api/${CUSTOMPATH}/cart`
  http.get(api).then((response) => {
    console.log('getCart', response.data.data)
    carts.value = response.data.data
  })
}

function removeCartItem (item) {
  const id = item.id
  const api = `${APIPATH}/api/${CUSTOMPATH}/cart/${id}`
  status.itemId = item.id
  http.delete(api).then((response) => {
    messageStore.push(response.data.message, 'success')
    getCart()
    status.itemId = ''
  })
}

function addCouponCode () {
  const api = `${APIPATH}/api/${CUSTOMPATH}/coupon`
  const couponData = {
    code: coupon.value
  }
  status.loading = 'couponLoading'
  http.post(api, { data: couponData }).then((response) => {
    console.log('套用優惠券', response.data)
    if (!response.data.success) {
      messageStore.push(response.data.message, 'danger')
    } else {
      messageStore.push(response.data.message, 'success')
    }
    getCart()
    status.loading = ''
  })
}

function onInvalidSubmit () {
  // ---vee-validate--- 原本 observer.validate() 驗證失敗時的提示
  messageStore.push('表單填寫不完整', 'danger')
  status.loading = ''
}

function creatOrder () {
  // ---vee-validate--- Form 的 @submit 只在驗證通過時觸發，等同原本 validate() 成功才送出
  const api = `${APIPATH}/api/${CUSTOMPATH}/order`
  const orderInfo = form
  status.loading = 'orderLoading'
  http.post(api, { data: orderInfo }).then((response) => {
    console.log('訂單完成', response)
    if (response.data.success) {
      router.push(`customer-checkout/${response.data.orderId}`)
    } else {
      messageStore.push(response.data.message, 'danger')
    }
    getCart()
    status.loading = ''
  })
}

getProducts()
getCart()
</script>
