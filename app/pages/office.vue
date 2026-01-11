<script setup lang="ts">
const { $api } = useNuxtApp();
const posts = dataOrFail(await useAsyncData(() => $api.posts.all()));
</script>
<template>
  <div>
    <h1>Office</h1>

    <nav>
      <NuxtLink to="/office/posts">Posts</NuxtLink> |
      <NuxtLink to="/office/create">Create Post</NuxtLink>
    </nav>

    <NuxtPage />
  </div>
</template>
