<script setup lang="ts">
  const { params } = useRoute();
  const id = params.id as string;
  const { $api } = useNuxtApp();
  const post = dataOrFail(await useAsyncData(() => $api.posts.one(id)));

  // of course it can be better: place images & comment to dedicated components
  const [ comments, images ] = await Promise.all([
    useAppFetch<any>(`/comments/post/${post.value.id}`),
    useAppFetch<any>(`/images/post/${post.value.id}`)
  ])
</script>
<template>
  <div>
    <h1>{{ post.title }}</h1>
    <div v-if="comments.data.value">
      <h2>Comment</h2>
      <pre>
        {{  comments.data }}
      </pre>
    </div>
    <div v-if="images.data.value">
      <h2>Images</h2>
      <pre>
        {{  images.data }}
      </pre>
    </div>
  </div>
</template>