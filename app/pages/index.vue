<script setup>
import { ref, computed } from 'vue'
import SupabaseDataProvider from '~/components/SupabaseDataProvider.vue'

import Navbar from '~/components/Navbar.vue'
import Header from '~/components/Header.vue'
import SectionServices from '~/components/SectionServices.vue'
import Introduce from '~/components/Introduce.vue'
import OurStrategy from '~/components/OurStrategy.vue'
import Slideshowprojects from '~/components/Slideshowprojects.vue'
import HappyCustomer from '~/components/HappyCustomer.vue'
import FAQSection from '~/components/FAQSection.vue'
import Footer from '~/components/Footer.vue'

const dataProviderRef = ref(null)

const servicesItems = computed(() => dataProviderRef.value?.servicesItems ?? [])
const strategySteps = computed(() => dataProviderRef.value?.strategySteps ?? [])
const projectItems = computed(() => dataProviderRef.value?.projectItems ?? [])
const faqSection = computed(() => dataProviderRef.value?.faqSection ?? null)
const loading = computed(() => dataProviderRef.value?.loading ?? false)
const error = computed(() => dataProviderRef.value?.error ?? null)
</script>

<template>
  <SupabaseDataProvider ref="dataProviderRef">
    <div>
      <Navbar />
      <Header />
      <SectionServices :items="servicesItems" />
      <OurStrategy :steps="strategySteps" />
      <Introduce />
      <Slideshowprojects :items="projectItems" :loading="loading" :error="error" />
      <HappyCustomer />
      <FAQSection :faqSection="faqSection" />
      <Footer />
    </div>
  </SupabaseDataProvider>
</template>