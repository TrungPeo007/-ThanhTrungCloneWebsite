<template>
  <div class="project-card">
    <div class="project-image">
      <img :src="image" :alt="`Project ${title}`" />
    </div>
    <div class="project-content">
      <div class="project-title">{{ title }}</div>
      <div class="project-category">{{ category }}</div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'ProjectSlide',
  props: {
    image: {
      type: String,
      required: true,
    },
    title: {
      type: String,
      required: true,
    },
    category: {
      type: String,
      required: true,
    },
  },
};
</script>

<style scoped>
.project-card {
  width: 100%;
  max-width: 350px;
  background: #fff;
  border-radius: 16px;
  overflow: hidden;
  box-shadow: 0 6px 16px rgba(0, 0, 0, 0.1);
  transition: transform 0.3s;
}

.project-card:hover {
  transform: translateY(-5px);
}

.project-image img {
  width: 100%;
  display: block;
}

.project-content {
  padding: 20px;
}

.project-title {
  font-size: 18px;
  font-weight: bold;
  color: #344767;
  margin-bottom: 8px;
}

.project-category {
  font-size: 14px;
  color: gray;
  text-transform: uppercase;
}
</style>