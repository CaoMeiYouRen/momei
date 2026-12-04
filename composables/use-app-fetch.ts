import { computed, unref } from 'vue'
import { type UseFetchOptions, type AsyncData, type NuxtError } from '#app'
import type { ApiResponse } from '@/types/api'
import type { MaybeReactive } from '@/types/utils'

type AppQueryScalar = string | number | boolean | null | undefined

type AppQueryResolvedValue = AppQueryScalar | AppQueryScalar[]

type AppQueryValue = AppQueryResolvedValue | MaybeReactive<AppQueryResolvedValue>

type AppQueryRecord = Record<string, AppQueryValue>

type AppFetchResponse<T> = [T] extends [undefined] ? unknown : T

type AppFetchOptions<T> = Omit<UseFetchOptions<AppFetchResponse<T>>, 'query'> & {
    query?: MaybeReactive<AppQueryRecord | undefined>
}

type AppApiFetchOptions = Omit<NonNullable<Parameters<typeof $fetch>[1]>, 'query'> & {
    query?: MaybeReactive<AppQueryRecord | undefined>
}

function resolveQueryRecord(query?: MaybeReactive<AppQueryRecord | undefined>) {
    const baseQuery = unref(query) || {}
    const params: Record<string, AppQueryResolvedValue> = {}

    for (const [key, value] of Object.entries(baseQuery)) {
        params[key] = unref(value)
    }

    return params
}

/**
 * A wrapper around useFetch that automatically appends the current language to the query.
 * This ensures that the data fetched matches the current UI locale.
 */
type AppFetchReturnData<T> = AppFetchResponse<T> extends void ? unknown : AppFetchResponse<T>

type UseAppFetchReturn<T> = AsyncData<AppFetchReturnData<T> | undefined, NuxtError<unknown> | undefined>

function createUseAppFetch<T = ApiResponse<unknown>>(
    url: string | (() => string),
    options: AppFetchOptions<T> = {},
): UseAppFetchReturn<T> {
    const { locale } = useI18n()

    const baseOptions = options as Omit<UseFetchOptions<AppFetchResponse<T>>, 'query'>

    const mergedOptions: UseFetchOptions<AppFetchResponse<T>> = {
        ...baseOptions,
        query: computed(() => {
            const params = resolveQueryRecord(options.query)

            return {
                language: locale.value,
                ...params,
            }
        }),
    }

    return useFetch<AppFetchResponse<T>>(url, mergedOptions as never)
}

export function useAppFetch<T = ApiResponse<unknown>>(
    url: string | (() => string),
    options: AppFetchOptions<T> = {},
): UseAppFetchReturn<T> {
    return createUseAppFetch(url, options)
}


/**
 * A wrapper around $fetch that automatically appends the current language to the query.
 * Useful for imperative calls.
 */
type UseAppApiReturn = ReturnType<typeof createUseAppApi>

function createUseAppApi() {
    const { locale } = useI18n()

    const $appFetch = <T = ApiResponse<unknown>>(url: string, options: AppApiFetchOptions = {}) => {
        const params = resolveQueryRecord(options.query)

        const query = {
            language: locale.value,
            ...params,
        }
        return $fetch<T>(url, {
            ...options,
            query,
        })
    }

    return {
        $appFetch,
    }
}

export function useAppApi(...args: Parameters<typeof createUseAppApi>): UseAppApiReturn {
    return createUseAppApi(...args)
}

