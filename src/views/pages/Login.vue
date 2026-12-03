<template>
  <div>
    <Loading :active="isLoading" />
    <Alert></Alert>
    <form class="form-signin" @submit.prevent="signin">
          <div class="form-label-group">
            <input type="email" id="inputEmail" class="form-control" v-model="user.username" placeholder="Email address" required autofocus>
            <label for="inputEmail">Email address</label>
          </div>
            <div class="form-label-group">
              <input type="password" id="inputPassword" class="form-control" v-model="user.password" placeholder="Password" required>
              <label for="inputPassword">Password</label>
            </div>
          <div class="checkbox mb-3">
            <label>
              <input type="checkbox" value="remember-me"> Remember me
            </label>
          </div>
        <button class="btn btn-lg btn-primary btn-block" type="submit">Sign in</button>
    </form>
  </div>
</template>
<script setup>
import { ref, reactive } from 'vue'
import { useRouter } from 'vue-router'
import Loading from 'vue-loading-overlay'
import Alert from '../../components/AlertMessage.vue'
import http, { APIPATH } from '../../api/http'

const router = useRouter()

const user = reactive({
  username: '',
  password: ''
})
const isLoading = ref(false)

function signin () {
  const api = `${APIPATH}/admin/signin`
  // const api = 'https://vue-course-api.hexschool.io/admin/signin';
  // 'https://vue-course-api.hexschool.io/api/joseph/products';
  isLoading.value = true
  http.post(api, user).then((response) => {
    console.log(response.data)
    if (response.data.success) {
      isLoading.value = false
      router.push('/admin/products')
    } else {
      isLoading.value = false
      alert(response.data.error.message)
    }
  })
}
</script>
<style scoped src="@/assets/css/Login.css">

</style>
