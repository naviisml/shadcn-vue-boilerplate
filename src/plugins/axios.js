import axios from "axios"

import { useCookie } from "@/composables/useCookie"
import { store } from "@/store.js"

const Cookie = useCookie()

// Request interceptor
axios.interceptors.request.use(request => {
  // set the csrf token
  /*const csrfToken = csrf();

    if (csrfToken) {
        request.headers['X-CSRF-TOKEN'] = csrfToken;

        console.info('CSRF token found.', csrfToken);
    } else {
        console.error('CSRF token not found: https://laravel.com/docs/csrf#csrf-x-csrf-token');
    }*/

  // set the bearer token
  let bearer_token = store.getters["auth/token"]

  if (bearer_token && !request.headers["Authorization"]) {
    request.headers["Authorization"] = `Bearer ${bearer_token}`
  }

  // set the locale header
  const locale = localStorage.getItem("Accept-Language")

  if (locale) {
    request.headers["Accept-Language"] = locale
  }

  // set the api headers
  request.headers["Accept"] = "application/json"

  return request
})

// Response interceptor
axios.interceptors.response.use(response => response, error => {
  const { status } = error

  if (status === 401) {
    // store.dispatch("auth/logout")

    console.error("401 Error: Unauthorized")
  }

  if (status >= 500) {
    console.error("500 Error: Server Error")
  }

  return error.response
})

/*function csrf(name = 'X-CSRF-TOKEN'){
    const metas = document.getElementsByTagName('meta');

    for (let i = 0; i < metas.length; i++) {
        if (metas[i].getAttribute('name') === name) {
            return metas[i].getAttribute('content');
        }
    }

    return false;
}*/
