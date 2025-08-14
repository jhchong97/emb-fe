<template>
  <form @submit.prevent="handleSubmit">
    <div><label>Title: <input v-model="form.title" required /></label></div>
    <div><label>Author: <input v-model="form.author" required /></label></div>
    <div><label>Genre: <input v-model="form.genre" /></label></div>
    <div><label>Description: <textarea v-model="form.description"></textarea></label></div>
    <div><label>ISBN: <input v-model="form.isbn" /></label></div>
    <div><label>Image: <input v-model="form.image" /></label></div>
    <div><label>Published: <input type="date" v-model="form.published" /></label></div>
    <div><label>Publisher: <input v-model="form.publisher" /></label></div>
    <button type="submit">Save</button>
  </form>
</template>

<script>
export default {
  props: { initialData: { type: Object, default: () => ({}) } },
  data() {
    return {
      form: { ...this.initialData } // initial data from parent
    }
  },
  watch: {
    initialData: {
      immediate: true,
      handler(newData) {
        console.log('initial data changed');
        // update form whenever initialData changes
        this.form = { ...newData }

        // optional: format the published date if needed
        if (this.form.published) {
          this.form.published = this.form.published.split('T')[0]
        }
      }
    }
  },
  methods: {
    handleSubmit() {
      this.$emit('submit', this.form)
    }
  }
}
</script>
