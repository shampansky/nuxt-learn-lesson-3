<script setup lang="ts">
  const form = reactive({
    login: '',
    password: ''
  })

  async function tryLogin(){
    try{
      const res = await useNuxtApp().$api.auth.login(form);

      localStorage.setItem('AUTH', res.token);
      document.location = '/';
    }
    catch(e){
      // 422 or
    }
  }
</script> 
<template>
  <div>
    <h1>Enter to site</h1>
    <form>
      Login: <input type="text" v-model="form.login" /><br>
      Password: <input type="password" v-model="form.password" /><br>
      <button @click.prevent="tryLogin">Send</button>
    </form>
  </div>
</template>