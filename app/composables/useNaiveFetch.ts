import type { UseFetchOptions } from 'nuxt/app'

export async function useNaiveFetch<T>(
  url: string | (() => string),
  options?: UseFetchOptions<T>,
) {
  const { data, error } = await useAppFetch<T>(url, options);

  if(error.value){
    throw createError({
      ...error.value,
      fatal: true
    });
  }

 /*  statusCode: error.value.statusCode ?? 500,
      message: error.value.statusCode === 404 ? 'Страница не найдена' : 'Неопознанная ошибка' */

  return data as Ref<T>; // because fetch is naive
}