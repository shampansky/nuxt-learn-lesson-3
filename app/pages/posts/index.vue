<script setup lang="ts">
const { $api } = useNuxtApp();
const posts = dataOrFail(await useAsyncData(() => $api.posts.all()));
  
  /*
    useFetch('a') ==logical=equals== useAsyncData(() => $fetch('a'))    
  */
</script>
<template>
  <div>
    <h1>Blog</h1>
    <ul>
      <li v-for="post in posts">
        <NuxtLink :to="`/posts/${post.id}`">{{ post.title }}</NuxtLink>
      </li>
      <li><NuxtLink :to="`/posts/0`">Wrong Sample</NuxtLink></li>
    </ul>
  </div>
</template>