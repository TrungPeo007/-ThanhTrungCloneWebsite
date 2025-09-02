<template>
  <section class="faq-section">
    <div class="container">
      <div class="row align-items-center g-5">
        <!-- Left Content -->
        <div class="col-lg-6">
          <div class="faq-label mb-3">FAQ</div>
          <h2 class="faq-title mb-3">
            If you don't see an answer to your question, you can send us an email from our contact form.
          </h2>
          <p class="faq-desc mb-4">
            Duis mollis, est non commodo luctus, nisi erat porttitor ligula, eget lacinia odio sem nec elit.
            Nullam quis risus eget urna mollis ornare.
          </p>
          <button class="btn-faq">All FAQ</button>
        </div>

        <!-- Right Content -->
        <div class="col-lg-6">
          <div class="faq-item" v-for="(item, index) in faqItems" :key="index">
            <i class="bi bi-square"></i>
            {{ item.question }}
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script>
export default {
  data() {
    return {
      faqItems: [
        { question: "How do I get my subscription receipt?" },
        { question: "Are there any discounts for people in need?" },
        { question: "Do you offer a free trial edit?" },
        { question: "How do I reset my Account password?" },
      ],
    };
  },
};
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

.faq-title {
  font-weight: 700;
  font-size: 2rem;
  color: #2c3e50;
  line-height: 1.3; 
}

.faq-desc {
  color: #6c757d;
  max-width: 500px;
  font-size: 1rem; /* Tăng kích thước chữ để dễ đọc */
  line-height: 1.6;
}

.btn-faq {
  background: #4bb4f8;
  color: #fff;
  font-weight: 600;
  border-radius: 30px;
  padding: 12px 28px; /* Tăng padding để cân đối */
  border: none;
  transition: background-color 0.3s ease; /* Thêm hiệu ứng hover */
}

.btn-faq:hover {
  background-color: #399de0; /* Màu nhạt hơn khi hover */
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
  font-size: 1rem; /* Tăng kích thước chữ để khớp với tiêu đề */
  color: #333; /* Màu chữ đậm hơn */
  cursor: pointer; /* Thêm con trỏ để chỉ ra có thể nhấp */
  transition: transform 0.2s ease, box-shadow 0.2s ease; /* Hiệu ứng khi hover */
}

.faq-item:hover {
  transform: translateY(-2px); /* Nổi lên khi hover */
  box-shadow: 0 12px 20px rgba(0, 0, 0, 0.1); /* Bóng tăng khi hover */
}

.faq-item i {
  color: #4bb4f8;
  margin-right: 12px;
  font-size: 1.1rem;
}

/* Đảm bảo căn giữa và khoảng cách hợp lý */
@media (min-width: 992px) {
  .col-lg-6 {
    padding-left: 15px;
    padding-right: 15px;
  }
}
</style>