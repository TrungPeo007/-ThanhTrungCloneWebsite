<script setup>
import { ref, computed, onMounted, defineExpose, provide, watch } from 'vue'
import { useSupabaseStore } from '~/stores/supabase'

const supabase = useSupabaseStore()

const servicesItems = computed(() =>
  supabase.items.filter(item => item.section_id === 1)
)

const strategySections = computed(() =>
  supabase.sections.filter(section => section.section_key === 'strategy')
)

const strategySteps = computed(() =>
  supabase.items
    .filter(item => item.section_id === 6)
    .sort((a, b) => a.order_index - b.order_index)
)

const projectItems = computed(() =>
  supabase.items.filter(item => item.id >= 1 && item.id <= 4)
)

const teamMembers = computed(() =>
  supabase.items
    .filter(item => item.section_id === 10)
    .sort((a, b) => a.order_index - b.order_index)
)

const faqSection = computed(() =>
  supabase.sections.find(section => section.section_key === 'faq')
)

provide('teamMembers', teamMembers)

onMounted(() => {
  supabase.fetchItems()
  supabase.fetchSectionsWithItems()
})

defineExpose({
  servicesItems,
  strategySections,
  strategySteps,
  projectItems,
  teamMembers,
  faqSection,
  error: supabase.error,
  loading: supabase.loading,
})
</script>

<template>
  <slot />
</template>