<template>
  <section class="py-5">
    <div class="container">
      <div class="row align-items-center">
        <!-- Left: Image -->
        <div class="col-md-6 left-img mb-4 mb-md-0">
          <img src="/images/i22.png" alt="Logo" />
        </div>
        <div class="col-md-6 text-content">
          <p class="section-subtitle">Why Choose Us?</p>
          <h2 class="section-title">We bring solutions to<br>make life easier.</h2>

          <!-- Feature 1 -->
          <div class="feature-item">
            <div class="d-flex align-items-center">
              <span class="checkbox-icon"></span>
              <span class="feature-title text-primary">Professional Design</span>
            </div>
            <p class="feature-text">
              Fusce dapibus, tellus ac cursus commodo, tortor mauris condimentum nibh, ut fermentum massa justo sit amet risus.
              Cras mattis consectetur purus sit amet fermentum. Praesent commodo cursus magna, vel.
            </p>
          </div>

          <!-- Feature 2 -->
          <div class="feature-item">
            <div class="d-flex align-items-center">
              <span class="checkbox-icon"></span>
              <span class="feature-title">Top-Notch Support</span>
            </div>
          </div>

          <!-- Feature 3 -->
          <div class="feature-item">
            <div class="d-flex align-items-center">
              <span class="checkbox-icon"></span>
              <span class="feature-title">Header and Slider Options</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
body {
  font-family: 'Quicksand', sans-serif;
  background: #ffffff;
}

.section-subtitle {
  text-transform: uppercase;
  color: #5e9edf;
  font-weight: 600;
  font-size: 0.8rem;
  margin-bottom: 10px;
}

.section-title {
  font-weight: 700;
  font-size: 2rem;
  color: #2c3e50;
  margin-bottom: 25px;
}

.feature-item {
  margin-bottom: 20px;
}

.feature-title {
  font-weight: 600;
  font-size: 1rem;
  color: #2c3e50;
  margin-left: 8px;
}

.feature-text {
  font-size: 0.9rem;
  color: #666;
  margin-top: 5px;
  margin-left: 32px;
}

.checkbox-icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 18px;
  height: 18px;
  border: 2px solid #5e9edf;
  border-radius: 3px;
  flex-shrink: 0;
}

.left-img img {
  max-width: 100%;
  height: auto;
  margin-right: 40px; /* Tạo khoảng cách bên phải của hình */
}

.text-content {
  padding-left: 60px; /* Xích nội dung chữ sang phải một chút */
}
</style>