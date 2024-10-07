<script setup lang="ts">
  const form = reactive({
    url: '',
    title: '',
    content: ''
  })

  async function tryAdd(){
    try{
      const res = await useNuxtApp().$api.posts.add(form);
    }
    catch(e){
      // 422 or
    }
  }
</script> 
<template>
  <div>
    <h1>Create post</h1>
    <form>
      Url: <input type="text" v-model="form.url" /><br>
      Title: <input type="text" v-model="form.title" /><br>
      Content: <input type="text" v-model="form.content" /><br>
      <button @click.prevent="tryAdd">Send</button>
    </form>
  </div>
</template>