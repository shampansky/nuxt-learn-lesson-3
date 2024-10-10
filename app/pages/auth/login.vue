<script setup lang="ts">
  const { $api } = useNuxtApp();
  const { pending, send, form, errors } = useForm(
    $api.auth.login,
    {
      login: '',
      password: ''
    },
    function(res){
      localStorage.setItem('AUTH', res.token);
      document.location = '/';
    }
  )
</script> 
<template>
  <div>
    <h1>Enter to site</h1>
    <form>
      <div>
        Login: <input type="text" v-model="form.login" />
        <div>{{ errors.login }}</div>
      </div>
      <div>
        Password: <input type="password" v-model="form.password" />
        <div>{{ errors.password }}</div>
      </div>
      <button @click.prevent="send" :disabled="pending">Send</button>
    </form>
  </div>
</template>