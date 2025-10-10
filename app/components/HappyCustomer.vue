<script setup>
import { inject, computed } from 'vue';

// Lấy dữ liệu từ SupabaseDataProvider
const teamMembers = inject('teamMembers');

// ✅ Lấy đủ 6 người từ section_id = 10
const testimonials = computed(() => teamMembers?.value ?? []);
</script>

<template>
  <section class="py-5">
    <div class="container text-center">
      <h6 class="text-primary fw-bold">HAPPY CUSTOMERS</h6>
      <h2 class="fw-bold mb-5">
        Don't take our word for it. See what <br> customers are saying about us.
      </h2>

      <!-- Hàng trên -->
      <div class="row justify-content-center g-4">
        <div
          class="col-md-4"
          v-for="(member, index) in testimonials.slice(0, 3)"
          :key="member.id"
          :class="{ 'middle-card': index === 1 }"
        >
          <div class="card testimonial-card">
            <div class="stars">★★★★★</div>
            <p>{{ member.description }}</p>
            <div class="d-flex align-items-center">
              <img :src="member.image_url" :alt="member.title" />
              <div>
                <div class="testimonial-author">{{ member.title }}</div>
                <div class="testimonial-role">{{ member.position }}</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Hàng dưới -->
      <div class="row justify-content-center g-4 mt-2">
        <div
          class="col-md-4"
          v-for="(member, index) in testimonials.slice(3, 6)"
          :key="member.id"
          :class="{ 'middle-card': index === 1 }"
        >
          <div class="card testimonial-card">
            <div class="stars">★★★★★</div>
            <p>{{ member.description }}</p>
            <div class="d-flex align-items-center">
              <img :src="member.image_url" :alt="member.title" />
              <div>
                <div class="testimonial-author">{{ member.title }}</div>
                <div class="testimonial-role">{{ member.position }}</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
  body {
    background: #4bb4f8;
    font-family: 'Quicksand', sans-serif;
  }

  .testimonial-card {
    border: none;
    border-radius: 12px;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
    padding: 20px;
    height: 100%;
  }

  .testimonial-card p {
    font-size: 0.95rem;
    color: #555;
    margin-bottom: 1rem;
  }

  .testimonial-card .stars {
    color: #f5b50a;
    font-size: 1rem;
    margin-bottom: 10px;
  }

  .testimonial-card img {
    width: 48px;
    height: 48px;
    border-radius: 50%;
    object-fit: cover;
    margin-right: 10px;
  }

  .testimonial-author {
    font-weight: 600;
  }

  .testimonial-role {
    font-size: 0.85rem;
    color: #666;
  }

  .col-md-4 {
    max-width: 320px;
  }

  .middle-card {
    max-height: 300px;
    padding: 20px;
    height: 100%;
    margin-top: 100px;
  }
</style>