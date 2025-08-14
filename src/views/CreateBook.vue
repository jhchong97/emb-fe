<template>
  <div>
    <h1>Create Book</h1>
    <BookForm @submit="createBook" />
  </div>
</template>

<script>
import BookForm from '../components/BookForm.vue'

export default {
  components: { BookForm },
  methods: {
    async createBook(book) {
      await fetch('http://localhost:3000/books', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(book)
      })
      this.$router.push('/')
    }
  }
}
</script>
