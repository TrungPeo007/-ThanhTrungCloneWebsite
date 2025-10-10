<script setup>
const props = defineProps({
  steps: {
    type: Array,
    default: () => [],
  },
});
</script>

<template>
  <section class="py-5">
    <div class="container">
      <div class="row align-items-center">
        <!-- Left -->
        <div class="col-md-6 mb-4 mb-md-0">
          <p class="section-subtitle">Our Strategy</p>
          <h2 class="section-title">Here are {{ steps.length }} working steps to<br>organize our projects.</h2>
          <p class="section-text">
            Aenean eu leo quam. Pellentesque ornare sem lacinia quam venenatis vestibulum...
          </p>
          <p class="section-text">
            Nullam id dolor id nibh ultricies vehicula ut id elit...
          </p>
          <button class="btn btn-learn">Learn More</button>
        </div>

        <!-- Right -->
        <div class="col-md-6">
          <div
            v-for="(step, index) in steps"
            :key="step.id"
            :class="`step-box step-${index + 1}`"
          >
            <div class="step-number">{{ String(index + 1).padStart(2, '0') }}</div>
            <div>
              <h5 class="step-title">{{ step.title }}</h5>
              <p class="step-text">{{ step.description }}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.section-subtitle {
  color: #5e9edf;
  font-size: 0.8rem;
  font-weight: 600;
  text-transform: uppercase;
  margin-bottom: 10px;
}

.section-title {
  font-weight: 700;
  font-size: 2rem;
  color: #2c3e50;
  margin-bottom: 20px;
}

.section-text {
  color: #667;
  font-size: 0.95rem;
  margin-bottom: 15px;
  line-height: 1.6;
}

.btn-learn {
  background-color: #5e9edf;
  color: #fff;
  font-weight: 600;
  border-radius: 50px;
  padding: 10px 25px;
  border: none;
  margin-top: 15px;
  transition: all 0.3s ease;
  position: relative;
  overflow: hidden;
  z-index: 1;
}

.btn-learn:hover {
  background-image: linear-gradient(45deg, #5e9edf, #2980b9);
  transform: translateY(-3px);
  box-shadow: 0 5px 15px rgba(94, 158, 223, 0.4);
}

.btn-learn::after {
  content: '';
  position: absolute;
  bottom: 0;
  left: 0;
  width: 0;
  height: 2px;
  background: #fff;
  transition: width 0.5s ease-in-out;
  z-index: -1;
}

.btn-learn:hover::after {
  width: 100%;
}

.step-box {
  background: #fff;
  border-radius: 12px;
  padding: 20px 25px;
  display: flex;
  align-items: center;
  box-shadow: 0 8px 20px rgba(0,0,0,0.05);
  margin-bottom: 25px;
  max-width: 90%;
}

.step-number {
  width: 50px;
  height: 50px;
  border-radius: 50%;
  background: #e9f5ff;
  color: #5e9edf;
  font-weight: 700;
  font-size: 1rem;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-right: 20px;
  flex-shrink: 0;
}

.step-title {
  font-weight: 600;
  color: #2c3e50;
  margin: 0;
}

.step-text {
  margin: 0;
  font-size: 0.9rem;
  color: #666;
}

.step-1 { margin-left: 0; }
.step-2 { margin-left: 50px; }
.step-3 { margin-left: 25px; }
</style>