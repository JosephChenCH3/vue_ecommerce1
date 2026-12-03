<template>
  <div>
    <Loading :active="isLoading" />
    <nav class="navbar navbar-dark fixed-top bg-dark flex-md-nowrap p-0 shadow">
      <a class="navbar-brand col-sm-3 col-md-2 me-0" href="#">Company name</a>
      <!--          <input class="form-control form-control-dark w-100" type="text" placeholder="Search" aria-label="Search"> -->
      <ul class="navbar-nav px-3">
        <li class="nav-item text-nowrap me-3">
          <a class="nav-link" href="#" @click.prevent="signout">
            登出
            <i class="fas fa-sign-out-alt"></i>
          </a>
        </li>
      </ul>
    </nav>
  </div>
</template>
<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import Loading from 'vue-loading-overlay'
import http, { APIPATH } from '../api/http'
import { useMessageStore } from '../stores/message'

const router = useRouter()
const messageStore = useMessageStore()

const isLoading = ref(false)

function signout () {
  const api = `${APIPATH}/logout`
  isLoading.value = false
  http.post(api).then((response) => {
    console.log(response)
    if (response.data.success) {
      router.push('/login')
      messageStore.push(response.data.message, 'success')
    } else {
      messageStore.push(response.data.message, 'danger')
    }
    isLoading.value = false
  })
}
</script>
