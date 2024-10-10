<script setup lang="ts">
  const { $api } = useNuxtApp();

  const titles = {
    '11111': 'Some',
    '22222': 'Other',
    '33333': 'Tired to select'
  }

  const { form, send, errors, pending } = useForm(
    $api.posts.add,
    {
      url: '',
      title: '11111',
      content: ''
    },
    function(post){
      navigateTo({ name: 'posts-id', params: { id: post.id } } )
    }
  );



</script> 
<template>
  <div>
    <h1>Create post</h1>
    <form>
      <div>
        Url: <input type="text" v-model="form.url" /><br>
        <div>{{ errors.url }}</div>
      </div>
      <div>
        Title:
        <select v-model="form.title">
          <option v-for="item,key in titles" :value="key">{{ item }}</option>
        </select>
        <div>{{ errors.title }}</div>
      </div>
      <div v-if="false">
        Title: <input type="text" v-model="form.title" /><br>
        <div>{{ errors.title }}</div>
      </div>
      <div>
        Content: <input type="text" v-model="form.content" /><br>
        <div>{{ errors.content }}</div>
      </div>
      <button @click.prevent="send" :disabled="pending">Send</button>
    </form>
  </div>
</template>