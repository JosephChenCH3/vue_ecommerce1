import { createRouter, createWebHashHistory } from 'vue-router'
import http, { APIPATH } from './api/http'
import Dashboard from '@/components/Dashboard.vue'
import Index from '@/components/index.vue'

const router = createRouter({
  history: createWebHashHistory(),
  routes: [
    {
      path: '/:pathMatch(.*)*',
      redirect: '/'
    },
    {
      path: '/login',
      name: 'Login',
      component: () => import('@/views/pages/Login.vue')
    },
    {
      path: '/admin',
      name: 'Dashboard',
      component: Dashboard,
      children: [
        {
          path: 'products',
          name: 'Products',
          component: () => import('@/views/pages/Products.vue'),
          meta: { requiresAuth: true }
        },
        {
          path: 'order-list',
          name: 'OrderList',
          component: () => import('@/views/pages/OrderList.vue'),
          meta: { requiresAuth: true }
        },
        {
          path: 'coupon-List',
          name: 'CouponList',
          component: () => import('@/views/pages/CouponList.vue'),
          meta: { requiresAuth: true }
        }
      ]
    },
    {
      path: '/user-simulation',
      name: 'DashboardSimulation',
      component: Dashboard,
      children: [
        {
          path: 'customer-order',
          name: 'Customerorder',
          component: () => import('@/views/pages/Customerorder.vue')
        },
        {
          path: 'customer-checkout/:orderId',
          name: 'CustomerCheckout',
          component: () => import('@/views/pages/CustomerCheckout.vue')
        }
      ]
    },
    {
      path: '/',
      name: 'Index',
      component: Index,
      children: [
        {
          path: '',
          name: 'Main',
          component: () => import('@/views/userpages/Main.vue')
        },
        {
          path: 'category/:productCategory',
          name: 'Category',
          component: () => import('@/views/userpages/ProductCategory.vue')
        },
        {
          path: 'search/:searchStr',
          name: 'Search',
          component: () => import('@/views/userpages/ProductCategory.vue')
        },
        {
          path: 'product-detail/:productId',
          name: 'ProductDetail',
          component: () => import('@/views/userpages/ProductDetail.vue')
        },
        {
          path: 'order/:cartId',
          name: 'Order',
          component: () => import('@/views/userpages/Order.vue')
        },
        {
          path: 'order-check/:userorderId',
          name: 'OrderCheck',
          component: () => import('@/views/userpages/OrderCheck.vue')
        },
        {
          path: 'page/terms',
          name: 'Terms',
          component: () => import('@/views/userpages/Terms.vue')
        },
        {
          path: 'page/policy',
          name: 'Policy',
          component: () => import('@/views/userpages/Policy.vue')
        },
        {
          path: 'page/disclaimer',
          name: 'Disclaimer',
          component: () => import('@/views/userpages/Disclaimer.vue')
        },
        {
          path: 'page/package',
          name: 'Package',
          component: () => import('@/views/userpages/Package.vue')
        }
      ]
    }
  ],
  scrollBehavior (to, from, savedPosition) {
    if (savedPosition) {
      return savedPosition
    }
    return { top: 0, left: 0 }
  }
})

router.beforeEach(async (to) => {
  if (to.meta.requiresAuth) {
    const api = `${APIPATH}/api/user/check`
    try {
      const response = await http.post(api)
      if (!response.data.success) {
        return { path: '/login' }
      }
    } catch {
      return { path: '/login' }
    }
  }
  return true
})

export default router
