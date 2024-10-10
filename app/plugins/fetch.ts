import { createAuthRepository } from "~/repository/auth";
import { createPostsRepository } from "~/repository/posts";

export default defineNuxtPlugin({
  name: 'fetch',
  parallel: true,
  async setup(nuxtApp){
    const config = useRuntimeConfig();

    const appFetch = $fetch.create({
      baseURL: config.public.apiBaseUrl,
      onRequest({ options }) {
        options.headers.append('Accept', 'application/json');

        if(import.meta.browser){
          let token = localStorage.getItem('AUTH'); // xss attacks included of course

          if(token){
            options.headers.append('Authorization', `Bearer ${token}`);
          }
        }
       
      },
      async onResponseError({ response }) {
        if(response.status == 401){
          nuxtApp.runWithContext(() => navigateTo('/auth/login'));
          // mb with real page reload
        }
      }
    });

    const api = {
      auth: createAuthRepository(appFetch),
      posts: createPostsRepository(appFetch)
    };
    
    return {
      provide: {
        appFetch,
        api
      }
    }
  }
});