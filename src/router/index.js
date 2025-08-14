import { createRouter, createWebHistory } from 'vue-router'
import BookList from '../components/BookList.vue'
import CreateBook from '../views/CreateBook.vue'
import EditBook from '../views/EditBook.vue'

const routes = [
  { path: '/', name: 'BookList', component: BookList },
  { path: '/create', name: 'CreateBook', component: CreateBook },
  { path: '/edit/:id', name: 'EditBook', component: EditBook }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router
