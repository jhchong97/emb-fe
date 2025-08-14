<template>
  <div>
    <h1>Edit Book</h1>
    <BookForm :initialData="book" @submit="updateBook" />
  </div>
</template>

<script>
import BookForm from '../components/BookForm.vue'

export default {
  components: { BookForm },
  data() {
    return { book: {} }
  },
  async created() {
    const res = await fetch(`http://localhost:3000/books/${this.$route.params.id}`)
    this.book = await res.json()
  },
  methods: {
    async updateBook(book) {
      // prevent called second time with event
      if (!book || !book.title) return;

      await fetch(`http://localhost:3000/books/${this.$route.params.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(book)
      })
      this.$router.push('/')
    }
  }
}
</script>
