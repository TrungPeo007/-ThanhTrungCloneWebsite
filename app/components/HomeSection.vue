<template>
  <div class="container py-5">
    <h2 class="text-center mb-4">Homepage Sections</h2>
    <div v-if="loading" class="text-center">Loading...</div>
    <div v-else-if="error" class="text-center text-danger">{{ error }}</div>
    <div v-else-if="sections.length === 0" class="text-center">No sections available.</div>
    <ul class="list-group" v-else>
      <li v-for="section in sections" :key="section.id" class="list-group-item">
        <h3>{{ section.title }}</h3>
        <p>{{ section.subtitle }}</p>
        <small>Order: {{ section.order_index }}, Status: {{ section.status }}</small>
        <ul v-if="section.homepage_items" class="mt-3">
          <li v-for="item in section.homepage_items" :key="item.id" class="list-group-item">
            <h4>{{ item.title }}</h4>
            <p>{{ item.description }}</p>
            <img v-if="item.image_url" :src="item.image_url" alt="Item Image" class="img-fluid" style="max-width: 200px;">
          </li>
        </ul>
      </li>
    </ul>
  </div>
</template>

<script>
import { onMounted } from 'vue';
import { useSupabaseStore } from '~/stores/supabase';

export default {
  name: 'HomeSections',
  setup() {
    const supabaseStore = useSupabaseStore();

    onMounted(() => {
      supabaseStore.fetchSectionsWithItems(); // Sử dụng join để lấy cả items
    });

    return {
      sections: supabaseStore.sections,
      loading: supabaseStore.loading,
      error: supabaseStore.error,
    };
  },
};
</script>

<style scoped>
.list-group-item {
  border: 1px solid #ddd;
  margin-bottom: 10px;
  border-radius: 5px;
}
</style>