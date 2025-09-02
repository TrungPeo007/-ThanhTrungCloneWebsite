import { defineStore } from 'pinia';
import { ref } from 'vue';
import { useNuxtApp } from '#app';

export const useSupabaseStore = defineStore('supabase', () => {
    const { $supabase } = useNuxtApp();
    //   const client = $supabase;

    const items = ref([]);
    const sections = ref([]);
    const error = ref(null);
    const loading = ref(false);

    const fetchItems = async () => {
        loading.value = true;
        error.value = null;
        const { data, error: err } = await $supabase
            .from('homepage_items')
            .select('*')
            .order('order_index', { ascending: true });

        if (err) error.value = err.message;
        else items.value = data || [];

        loading.value = false;
    };

    const fetchSectionsWithItems = async () => {
        loading.value = true;
        error.value = null;
        const { data, error: err } = await $supabase
            .from('homepage_sections')
            .select('*, homepage_items(*)')
            .order('created_at', { ascending: false })
            .in('id', [3, 4, 5, 6, 7]);

        if (err) error.value = err.message;
        else sections.value = data || [];

        loading.value = false;
    };

    return {
        items,
        sections,
        error,
        loading,
        fetchItems,
        fetchSectionsWithItems,
    };
});