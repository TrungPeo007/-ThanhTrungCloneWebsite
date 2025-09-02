<template>
  <section class="projects-section">
    <div class="container">
      <h2 class="section-title">
        Check out some of our awesome projects<br />
        with creative ideas and great design.
      </h2>

      <div v-if="supabaseStore.loading" class="text-center">Loading...</div>
      <div v-else-if="supabaseStore.error" class="text-center text-danger">{{ supabaseStore.error }}</div>
      <div v-else-if="filteredItems.length === 0" class="text-center">No projects available.</div>

      <div v-else class="swiper" ref="swiperContainer">
        <div class="swiper-wrapper">
          <div
            v-for="(item, index) in filteredItems"
            :key="index"
            class="swiper-slide"
          >
            <ProjectSlide
              :image="item.image_url"
              :title="item.title"
              :category="item.description"
            />
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { onMounted, ref, computed, nextTick } from 'vue';
import Swiper from 'swiper';
import 'swiper/swiper-bundle.css';
import ProjectSlide from './ProjectSlide.vue';
import { useSupabaseStore } from '~/stores/supabase';

const supabaseStore = useSupabaseStore();
const swiperContainer = ref(null);
let swiperInstance = null;

const filteredItems = computed(() =>
  supabaseStore.items.filter(item => item.id >= 2 && item.id <= 4)
);

onMounted(async () => {
  await supabaseStore.fetchItems();

  await nextTick(() => {
    if (filteredItems.value.length > 0 && swiperContainer.value) {
      swiperInstance = new Swiper(swiperContainer.value, {
        slidesPerView: 3,
        spaceBetween: 30,
        loop: true,
        autoplay: {
          delay: 2500,
          disableOnInteraction: false,
        },
        grabCursor: true,
        breakpoints: {
          0: {
            slidesPerView: 1,
          },
          768: {
            slidesPerView: 2,
          },
          1024: {
            slidesPerView: 3,
          },
        },
      });
    }
  });
});
</script>

<style scoped>
.projects-section {
  text-align: center;
  padding: 60px 20px;
  font-family: 'Quicksand', sans-serif;
}

.section-title {
  font-size: 28px;
  font-weight: bold;
  margin-bottom: 40px;
  color: #344767;
}

.swiper {
  width: 100%;
  max-width: 1200px;
  margin: auto;
}

.swiper-slide {
  display: flex;
  justify-content: center;
}
</style>