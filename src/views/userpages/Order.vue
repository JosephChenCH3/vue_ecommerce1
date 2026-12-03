<template>
  <div>
    <Loading :active="isLoading" />
    <div class="my-5 container col-lg-6" v-if="carts.total == 0">
      <div class="h5 text-danger">購物清單中無任何商品</div>
      <router-link to="/">返回首頁</router-link>
    </div>
    <div class="my-5 container col-lg-6" v-if="carts.total != 0">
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
                <td></td>
              </tr>
              <tr class="text-success text-end" v-if="carts.total !== carts.final_total">
                <td colspan="4" class="align-middle">
                  <h5>折扣價：{{ currency(carts.final_total) }}元</h5>
                </td>
                <td></td>
              </tr>
            </tbody>
          </table>
          <div class="mb-3">
            <div class="row col-12  align-middle">
              <div class="align-middle" style="line-height: 24px">使用優惠代碼：</div>
              <div class="form-check form-switch">
                <input class="form-check-input align-middle" type="checkbox" id="is_enabled" :true-value="1" :false-value="0" v-model="coupon_is_enabled">
                <label class="form-check-label" for="is_enabled"></label>
              </div>
            </div>
          </div>
          <div class="input-group mb-3 col-12" v-if="coupon_is_enabled">
            <input type="text" class="form-control" placeholder="請輸入優惠代碼" aria-label="" aria-describedby="button-addon2" v-model="coupon">
            <button class="btn btn-outline-secondary" type="button" id="button-addon2" @click.prevent="addCouponCode">
              <i class="fas fa-spinner fa-pulse" v-if="status.loading == 'couponLoading'"></i>
              套用
            </button>
          </div>
        </div>
      </div>
    </div>
    <div class="my-5 container col-lg-6" v-if="carts.total != 0">
      <div class="card border-0 shadow-sm bg-light">
        <div class="pt-3" style="height: 25px; background-size: cover; background-position: center">
          <h5 class="text-dark text-center">訂購人資訊</h5>
        </div>
        <!-- vee-validate -->
        <Form class="mt-5 pb-3 col-md-12" @submit="creatOrder" @invalid-submit="onInvalidSubmit">
          <!-- vee-validate -->
          <div>
            <label for="useremail">Email</label>
            <Field name="email" rules="required|email" type="email" class="form-control" v-model="form.user.email" id="useremail" placeholder="請輸入Email" />
            <ErrorMessage name="email" as="p" class="text-danger" />
          </div>
          <div>
            <label for="username">收件人姓名</label>
            <Field name="收件人姓名" rules="required" type="text" class="form-control" v-model="form.user.name" id="username" placeholder="請輸入姓名" />
            <ErrorMessage name="收件人姓名" as="p" class="text-danger" />
          </div>
          <div>
            <label for="usertel">收件人電話</label>
            <Field name="收件人電話" rules="required" type="tel" class="form-control" v-model="form.user.tel" id="usertel" placeholder="請輸入電話" />
            <ErrorMessage name="收件人電話" as="p" class="text-danger" />
          </div>
          <div>
            <label for="useraddress">收件人地址</label>
            <Field name="收件人地址" rules="required" type="text" class="form-control" v-model="form.user.address" id="useraddress" placeholder="請輸入地址" />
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
            <button class="btn btn-danger" v-if="status.loading != 'orderLoading'">
              送出訂單
            </button>
            <div v-if="status.loading == 'orderLoading'">
              <i class="fas fa-spinner fa-pulse" v-if="status.loading == 'orderLoading'"></i>
              訂單傳送中
            </div>
          </div>
        </Form>
        <!-- vee-validate -->
      </div>
    </div>
  </div>
</template>
<script setup>
import { ref, reactive } from 'vue'
import { useRouter, onBeforeRouteLeave } from 'vue-router'
import { Form, Field, ErrorMessage } from 'vee-validate'
import Loading from 'vue-loading-overlay'
import http, { APIPATH, CUSTOMPATH } from '../../api/http'
import currency from '../../utils/currency'
import { useMessageStore } from '../../stores/message'

const router = useRouter()
const messageStore = useMessageStore()

const isLoading = ref(false)
const status = reactive({
  itemId: '',
  cartId: '',
  loading: ''
})
const carts = ref({})
const coupon = ref('')
const coupon_is_enabled = ref('')
const form = reactive({
  user: {
    name: '',
    email: '',
    tel: '',
    address: '',
    payment_method: ''
  },
  message: '',
  cartArrayToLS: []
})
const user = reactive({
  username: 'joseph.work01@gmail.com',
  password: 'Jcw0122456'
})

function getCart () {
  const api = `${APIPATH}/api/${CUSTOMPATH}/cart`
  isLoading.value = true
  http.get(api).then((response) => {
    console.log('getCart', response.data.data)
    carts.value = response.data.data
    isLoading.value = false
  })
}

function removeCartItem (item) {
  const id = item.id
  const api = `${APIPATH}/api/${CUSTOMPATH}/cart/${id}`
  status.itemId = item.id
  http.delete(api).then((response) => {
    console.log(response.data, item)
    if (response.data.success) {
      messageStore.push(`${response.data.message} ${item.product.title} 商品`, 'success')
    } else {
      messageStore.push(response.data.message, 'danger')
    }
    getCart()
    status.itemId = ''
  })
}

function removeAllCartItem () {
  isLoading.value = true
  carts.value.carts.forEach((element) => {
    const id = element.id
    const api = `${APIPATH}/api/${CUSTOMPATH}/cart/${id}`
    http.delete(api).then((response) => {
      console.log(response.data)
      if (response.data.success) {
        console.log('Cart已全刪除')
      } else {
        console.log('Cart全刪除失敗')
      }
      isLoading.value = false
    })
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
      coupon_is_enabled.value = false
      messageStore.push(response.data.message, 'danger')
    } else {
      messageStore.push(response.data.message, 'success')
    }
    getCart()
    status.loading = ''
  })
}

function creatOrder () {
  const api = `${APIPATH}/api/${CUSTOMPATH}/order`
  const orderInfo = form
  status.loading = 'orderLoading'
  // 上傳訂單
  http.post(api, { data: orderInfo }).then((response) => {
    console.log('訂單完成', response)
    if (response.data.success) {
      updateStock() // 更新庫存數量
      router.push(`/order-check/${response.data.orderId}`)
    } else {
      messageStore.push(response.data.message, 'danger')
    }
    status.loading = ''
  })
}

// ---vee-validate--- 表單驗證未通過時觸發
function onInvalidSubmit () {
  messageStore.push('表單填寫不完整', 'danger')
  status.loading = ''
}

function updateStock () {
  // let count = 0
  let newProduct = []
  const apilg = `${APIPATH}/admin/signin`
  isLoading.value = true
  // 登入後台驗證
  http.post(apilg, user).then((response) => {
    console.log(response.data)
    if (response.data.success) {
      console.log('登入成功')
      carts.value.carts.forEach((element) => {
        const apiGet = `${APIPATH}/api/${CUSTOMPATH}/product/${element.product_id}`
        // 抓取該ID對應商品
        http.get(apiGet).then((response) => {
          if (response.data.success) {
            console.log('getProduct', response.data)
            // 計算 庫存-已訂購
            newProduct = response.data.product
            newProduct.stock = element.product.stock - element.qty
            console.log('newProduct', newProduct, 'stock', newProduct.stock)
            const apiPut = `${APIPATH}/api/${CUSTOMPATH}/admin/product/${element.product_id}`
            // 更新商品資訊(包含新庫存量)
            http.put(apiPut, { data: newProduct }).then((response) => {
              console.log('putProduct', response.data)
              if (response.data.success) {
                console.log('庫存量更新成功')
                isLoading.value = false
              } else {
                console.log('庫存量更新錯誤')
                isLoading.value = false
              }
            })
          } else {
            console.log('產品資料讀入錯誤')
            isLoading.value = false
          }
        })
      })
    } else {
      console.log('登入失敗', response.data.error.message)
      isLoading.value = false
    }
  })
}

getCart()

onBeforeRouteLeave((to, from) => {
  if (carts.value.total === 0) {
    return true
  } else if (to.name === 'OrderCheck') {
    return true
  } else {
    const answer = confirm(`訂單尚未建立，\n離開此頁面將遺失商品資訊！`)
    if (answer) {
      removeAllCartItem()
      return true
    } else {
      return false
    }
  }
})
</script>
