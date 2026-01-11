<script setup lang="ts">
const { $api } = useNuxtApp();
const posts = dataOrFail(await useAsyncData(() => $api.posts.all()));

/*
      useFetch('a') ==logical=equals== useAsyncData(() => $fetch('a'))    
    */
</script>
<template>
  <div>
    <h2>Office Posts</h2>
    <ul>
      <li v-for="post in posts">
        <NuxtLink :to="`/office/posts/${post.id}`">{{ post.title }}</NuxtLink>
      </li>
      <li><NuxtLink :to="`/office/posts/0`">Wrong Sample</NuxtLink></li>
    </ul>

    <NuxtPage />
  </div>
</template>
