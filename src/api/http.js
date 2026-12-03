import axios from 'axios'

export const APIPATH = import.meta.env.VITE_APIPATH
export const CUSTOMPATH = import.meta.env.VITE_CUSTOMPATH

const http = axios.create({
  withCredentials: true // cookie存入驗證碼用
})

export default http
