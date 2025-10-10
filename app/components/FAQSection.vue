<template>
  <section class="faq-section">
    <div class="container">
      <div class="row align-items-center g-5">
        <!-- Left Content -->
        <div class="col-lg-6">
          <div class="faq-label mb-3" v-if="faqSection">
            Section Key: {{ faqSection.section_key?.toUpperCase() || 'FAQ' }}
          </div>
          <div class="faq-id mb-2" v-if="faqSection">
            Section ID: {{ faqSection.id }}
          </div>
          <h2 class="faq-title mb-3" v-if="faqSection">
            {{ faqSection.title }}
          </h2>
          <p class="faq-desc mb-4" v-if="faqSection">
            {{ faqSection.subtitle }}
          </p>
          <button class="btn-faq">All FAQ</button>
        </div>

        <!-- Right Content -->
        <div class="col-lg-6">
          <div class="faq-item" v-for="(item, index) in faqItems" :key="index">
            <i class="bi bi-question-circle-fill"></i>
            <span>{{ item.question }}</span>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
defineProps({
  faqSection: Object
})

const faqItems = [
  { question: 'How do I get my subscription receipt?' },
  { question: 'Are there any discounts for people in need?' },
  { question: 'Do you offer a free trial edit?' },
  { question: 'How do I reset my Account password?' }
]
</script>

<style scoped>
.faq-section {
  padding: 80px 0;
  background-color: #f9f9f9;
  font-family: 'Quicksand', sans-serif;
}

.faq-label {
  color: #4bb4f8;
  font-weight: 700;
  font-size: 0.9rem;
  letter-spacing: 0.05em;
  text-transform: uppercase;
}

.faq-id {
  color: #999;
  font-size: 0.85rem;
  margin-bottom: 8px;
}

.faq-title {
  font-weight: 700;
  font-size: 2rem;
  color: #2c3e50;
  line-height: 1.3;
}

.faq-desc {
  color: #6c757d;
  max-width: 500px;
  font-size: 1rem;
  line-height: 1.6;
}

.btn-faq {
  background: #4bb4f8;
  color: #fff;
  font-weight: 600;
  border-radius: 30px;
  padding: 12px 28px;
  border: none;
  transition: background-color 0.3s ease;
}

.btn-faq:hover {
  background-color: #399de0;
}

.faq-item {
  background: #fff;
  border-radius: 12px;
  padding: 16px 20px;
  margin-bottom: 18px;
  box-shadow: 0 8px 16px rgba(0, 0, 0, 0.06);
  display: flex;
  align-items: center;
  font-weight: 500;
  font-size: 1rem;
  color: #333;
  cursor: pointer;
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}

.faq-item:hover {
  transform: translateY(-2px);
  box-shadow: 0 12px 20px rgba(0, 0, 0, 0.1);
}

.faq-item i {
  color: #4bb4f8;
  margin-right: 12px;
  font-size: 1.2rem;
}

@media (min-width: 992px) {
  .col-lg-6 {
    padding-left: 15px;
    padding-right: 15px;
  }
}
</style>