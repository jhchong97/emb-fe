<template>
  <div>
    <h1>Book List</h1>
    <button @click="$router.push('/create')">+ Add Book</button>

    <table border="1">
      <thead>
        <tr>
          <th>Title</th>
          <th>Author</th>
          <th>Genre</th>
          <th>Action</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="book in books" :key="book.id">
          <td @click="$router.push(`/edit/${book.id}`)" style="cursor:pointer">{{ book.title }}</td>
          <td>{{ book.author }}</td>
          <td>{{ book.genre }}</td>
          <td>
            <button @click="deleteBook(book.id)">Delete</button>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<script>
export default {
  data() {
    return { books: [] }
  },
  created() {
    this.fetchBooks()
  },
  watch: {
    '$route'() {
      // refetch whenever route changes (optional)
      this.fetchBooks()
    }
  },
  methods: {
    async fetchBooks() {
      const res = await fetch('http://localhost:3000/books') // your API
      this.books = await res.json()
    },
    async deleteBook(id) {
      await fetch(`http://localhost:3000/books/${id}`, { method: 'DELETE' })
      this.fetchBooks()
    }
  }
}
</script>
