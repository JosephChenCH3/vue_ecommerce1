<template>
  <div class="message-alert">
<!--     <div class="alert alert-dismissible"
      :class="'alert-' + item.status"
      v-for="(item, i) in messages" :key="i"> -->
    <div class="alert alert-dismissible shadow-sm"
      :class="[{'alert-success' : item.status == 'success'},{'alert-danger' : item.status == 'danger'},{'alert-warning' : item.status == 'warning'}]"
      v-for="(item, i) in messageStore.messages" :key="i">
      {{ item.message }}
      <button type="button" class="btn-close" @click="messageStore.remove(i)" aria-label="Close">
      </button>
    </div>
  </div>
</template>

<script setup>
import { useMessageStore } from '../stores/message'

const messageStore = useMessageStore()
</script>

<style scope src="../assets/css/AlertMessage.css">

</style>
