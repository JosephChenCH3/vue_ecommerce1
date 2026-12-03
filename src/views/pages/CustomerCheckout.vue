<template>
    <div>
      <Loading :active="isLoading" />
        <div class="my-5 row justify-content-center">
            <form class="col-md-6" @submit.prevent="payOrder">
                <table class="table">
                    <thead>
                        <th>品名</th>
                        <th>數量</th>
                        <th>單價</th>
                    </thead>
                    <tbody>
                        <tr v-for="item in order.products" :key="item.id">
                            <td class="align-middle">{{ item.product.title }}</td>
                            <td class="align-middle">{{ item.qty }}/{{ item.product.unit }}</td>
                            <td class="align-middle text-end">{{ item.final_total }}</td>
                        </tr>
                    </tbody>
                    <tfoot>
                        <tr>
                            <td colspan="2" class="text-end">總計</td>
                            <td class="text-end">{{ order.total }}</td>
                        </tr>
                    </tfoot>
                </table>
                <table class="table">
                    <tbody>
                        <tr>
                            <th width="100">Email</th>
                            <td>{{ order.user.email }}</td>
                        </tr>
                        <tr>
                            <th>姓名</th>
                            <td>{{ order.user.name }}</td>
                        </tr>
                        <tr>
                            <th>收件人電話</th>
                            <td>{{ order.user.tel }}</td>
                        </tr>
                        <tr>
                            <th>收件人地址</th>
                            <td>{{ order.user.address }}</td>
                        </tr>
                        <tr>
                            <th>付款狀態</th>
                            <td>
                                <span v-if="!order.is_paid">尚未付款</span>
                                <span v-else class="text-success">付款完成</span>
                            </td>
                        </tr>
                    </tbody>
                </table>
                <div class="text-end" v-if="order.is_paid === false">
                    <button class="btn btn-danger">
                      <i class="fas fa-spinner fa-pulse" v-if="status.loading == 'orderLoading'"></i>
                      確認付款去
                </button>
                </div>
            </form>
        </div>
    </div>
</template>

<script setup>
import { ref, reactive } from 'vue'
import { useRoute } from 'vue-router'
import Loading from 'vue-loading-overlay'
import http, { APIPATH, CUSTOMPATH } from '../../api/http'
import { useMessageStore } from '../../stores/message'

const messageStore = useMessageStore()
const route = useRoute()

const orderId = ref('')
const order = ref({
  user: {},
  is_paid: ''
})
const isLoading = ref(false)
const status = reactive({
  loading: ''
})

function getOrder () {
  const api = `${APIPATH}/api/${CUSTOMPATH}/order/${orderId.value}`
  isLoading.value = true
  http.get(api).then((response) => {
    console.log('getOrder', response.data)
    isLoading.value = false
    order.value = response.data.order
  })
}

function payOrder () {
  const api = `${APIPATH}/api/${CUSTOMPATH}/pay/${orderId.value}`
  status.loading = 'orderLoading'
  http.post(api).then((response) => {
    console.log('getOrder', response.data)
    if (response.data.success) {
      order.value.is_paid = response.data.is_paid
      messageStore.push(response.data.message, 'success')
    } else {
      messageStore.push(response.data.message, 'danger')
    }
    getOrder()
    status.loading = ''
  })
}

orderId.value = route.params.orderId
getOrder()
</script>
