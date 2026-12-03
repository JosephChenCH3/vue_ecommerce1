<template>
  <div>
    <Loading :active="isLoading" />
    <div class="text-end my-3">
      <button class="btn btn-primary" @click="openModal(true)">新增優惠碼</button>
    </div>
    <table class="table mt4">
      <thead>
        <td>分類</td>
        <td>名稱</td>
        <td>折扣</td>
        <td>到期日</td>
        <td>優惠碼</td>
        <td>啟用</td>
        <td>編輯</td>
      </thead>
      <tbody>
        <tr v-for="item in coupons" :key="item.id">
          <td>{{ item.category }}</td>
          <td>{{ item.title }}</td>
          <td>{{ item.percent }}</td>
          <td>{{ item.due_date }}</td>
          <td>{{ item.code }}</td>
          <td v-if="item.is_enabled" class="text-success">已啟用</td>
          <td v-else class="text-warning">未啟用</td>
          <td>
            <div class="btn-group" role="group" aria-label="Third group">
              <button class="btn btn-success btn-sm" @click.prevent="openModal(false, item)">編輯</button>
              <button class="btn btn-outline-warning btn-sm" @click.prevent="openDelModal(item)">刪除</button>
            </div>
          </td>
        </tr>
      </tbody>
    </table>
    <Pagecomponent :content="pagenation" @getPagenationOut="getCoupons"></Pagecomponent>
    <!-- Modal -->
    <div class="modal fade" id="couponModal" tabindex="-1" role="dialog" aria-labelledby="exampleModalLabel" aria-hidden="true">
      <div class="modal-dialog" role="document">
        <div class="modal-content border-0">
          <div class="modal-header bg-dark text-white">
            <h5 class="modal-title" id="exampleModalLabel">
              <span>新增優惠碼</span>
            </h5>
            <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close">
            </button>
          </div>
          <div class="modal-body">
            <div class="row">
              <div class="mb-3 col-md-6">
                <label for="category">分類</label>
                <input type="unit" class="form-control" id="category" placeholder="請選擇分類" v-model="tempCoupon.category">
              </div>
              <div class="mb-3 col-md-6">
                <label for="title">名稱</label>
                <input type="text" class="form-control" id="title" placeholder="請輸入名稱" v-model="tempCoupon.title">
              </div>
            </div>
            <div class="row">
              <div class="mb-3 col-md-6 me-auto">
                <label for="percent" class="d-block">折扣</label>
                <input type="text" class="form-control d-inline col-md-9" id="percent" placeholder="請輸入0~100" v-model="tempCoupon.percent">
                <div class="align-middle d-inline col-md-1" style="line-height: 24px">％</div>
              </div>
              <div class="mb-3 col-md-6 ">
                <label for="due_date">到期日</label>
                <input type="text" class="form-control" id="due_date" placeholder="請輸入到期日" v-model="tempCoupon.due_date">
              </div>
            </div>
            <div class="row">
              <div class="mb-3 col-md-6 me-auto">
                <label for="code">優惠碼</label>
                <div class="input-group mb-3">
                  <input type="text" class="form-control" id="code" placeholder="優惠代碼" aria-label="優惠代碼" aria-describedby="basic-addon2" v-model="tempCoupon.code">
                  <button class="btn btn-outline-secondary" @click.prevent="createCouponCode" type="button">
                    <i class="fas fa-sync-alt"></i>
                  </button>
                </div>
              </div>
            </div>
            <div class="row col-6  align-middle">
              <div class="align-middle" style="line-height: 24px">是否啟用：</div>
              <div class="form-check form-switch">
                <input class="form-check-input align-middle" type="checkbox" id="is_enabled" :true-value="true" :false-value="false" v-model="tempCoupon.is_enabled">
                <label class="form-check-label" for="is_enabled"></label>
              </div>
            </div>
          </div>
          <div class="modal-footer">
            <button type="button" class="btn btn-outline-secondary" data-bs-dismiss="modal">取消</button>
            <button type="button" class="btn btn-primary" @click.prevent="updateCoupon">確認</button>
          </div>
        </div>
      </div>
    </div>
    <div class="modal fade" id="delCouponModal" tabindex="-1" role="dialog" aria-labelledby="exampleModalLabel" aria-hidden="true">
      <div class="modal-dialog" role="document">
        <div class="modal-content border-0">
          <div class="modal-header bg-danger text-white">
            <h5 class="modal-title" id="exampleModalLabel">
              <span>刪除產品</span>
            </h5>
            <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close">
            </button>
          </div>
          <div class="modal-body">
            是否刪除 <strong class="text-danger">
              {{ }}</strong> 商品(刪除後將無法恢復)。
          </div>
          <div class="modal-footer">
            <button type="button" class="btn btn-outline-secondary" data-bs-dismiss="modal">取消</button>
            <button type="button" class="btn btn-danger" @click="removeCoupon">確認刪除</button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
<script setup>
import { ref, reactive } from 'vue'
import Loading from 'vue-loading-overlay'
import Pagecomponent from '../../components/PageComponent.vue'
import http, { APIPATH, CUSTOMPATH } from '../../api/http'
import { showModal, hideModal } from '../../utils/modal'
import { useMessageStore } from '../../stores/message'

const messageStore = useMessageStore()

const coupons = ref([])
const tempCoupon = ref({})
const pagenation = ref({})
const isNew = ref(false)
const delId = ref('')
const isLoading = ref(false)
const status = reactive({
  loading: false
})
const categoryItem = ref([])
const seletedCategory = ref('all')

function getCoupons (page = 1) {
  const api = `${APIPATH}/api/${CUSTOMPATH}/admin/coupons?page=${page}`
  isLoading.value = true
  http.get(api).then((response) => {
    console.log('getCoupons', response.data)
    isLoading.value = false
    coupons.value = response.data.coupons
    pagenation.value = response.data.pagination
  })
}

function selectCategory (categoryName) {
  console.log(categoryName)
  return coupons.value.filter((element) => { return element.category === categoryName })
}

function openModal (isNewValue, item) {
  if (isNewValue) {
    tempCoupon.value = { code: '' }
    isNew.value = true
    createCouponCode()
  } else {
    tempCoupon.value = Object.assign({}, item)
    isNew.value = false
  }
  showModal('couponModal')
}

function createCouponCode () {
  tempCoupon.value.code = Math.random().toString(36).substring(7)
}

function updateCoupon () {
  let api = `${APIPATH}/api/${CUSTOMPATH}/admin/coupon`
  let httpMethod = 'post'
  const coupon = {
    category: tempCoupon.value.category,
    title: tempCoupon.value.title,
    is_enabled: tempCoupon.value.is_enabled,
    percent: tempCoupon.value.percent,
    due_date: tempCoupon.value.due_date,
    code: tempCoupon.value.code
  }
  if (!isNew.value) {
    api = `${APIPATH}/api/${CUSTOMPATH}/admin/coupon/${tempCoupon.value.id}`
    httpMethod = 'put'
  }
  isLoading.value = true
  http[httpMethod](api, { data: coupon }).then((response) => {
    console.log('updateCoupon', response.data)
    isLoading.value = false
    if (response.data.success) {
      coupons.value = response.data.coupons
      messageStore.push(response.data.message, 'success')
      hideModal('couponModal')
    } else {
      messageStore.push(response.data.message, 'danger')
    }
    getCoupons(pagenation.value.current_page)
  })
}

function openDelModal (item) {
  tempCoupon.value = Object.assign({}, item)
  delId.value = item.id
  showModal('delCouponModal')
}

function removeCoupon () {
  const api = `${APIPATH}/api/${CUSTOMPATH}/admin/coupon/${delId.value}`
  http.delete(api).then((response) => {
    console.log('removeCoupon', response.data)
    hideModal('delCouponModal')
    getCoupons()
  })
}

getCoupons()
</script>
