<template>
  <section class="service-section text-center">
    <div class="container">
      <p class="section-subtitle">What We Do?</p>
      <h2 class="section-title">
        The service we offer is specifically<br>
        designed to meet your needs.
      </h2>
      <div class="row">
        <!-- Web Design -->
        <div class="col-md-4 mb-4">
          <div class="service-box">
            <img src="/images/i18.png" alt="Logo" />
            <br>
            <br></br>
            <h3 class="service-title">Web Design</h3>
            <p class="service-text">
              Nulla vitae elit libero, a pharetra augue.<br>
              Donec id elit non mi porta gravida at eget.<br>
              Fusce dapibus tellus.
            </p>
            <a href="#" class="learn-more">Learn More ⟶</a>
          </div>
        </div>
        <!-- Graphic Design -->
        <div class="col-md-4 mb-4">
          <div class="service-box">
           <img src="/images/i24.png" alt="Logo" />
            <h3 class="service-title">Graphic Design</h3>
            <p class="service-text">
              Maecenas faucibus mollis interdum.<br>
              Vivamus sagittis lacus vel augue laoreet.<br>
              Sed posuere consectetur.
            </p>
            <a href="#" class="learn-more">Learn More ⟶</a>
          </div>
        </div>
        <!-- 3D Animation -->
        <div class="col-md-4 mb-4">
          <div class="service-box">
            <img src="/images/i19.png" alt="Logo" />
            <h3 class="service-title">3D Animation</h3>
            <p class="service-text">
              Cras justo odio, dapibus ac facilisis in,<br>
              egestas eget quam. Praesent commodo<br>
              cursus magna scelerisque.
            </p>
            <a href="#" class="learn-more">Learn More ⟶</a>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
body {
  background: linear-gradient(to bottom, #EAF6FF 0%, #ffffff 100%);
}

.service-section {
  padding: 80px 0;
}

.section-subtitle {
  text-transform: uppercase;
  color: #5AB1F1;
  font-size: 0.75rem;
  font-weight: 600;
  margin-bottom: 10px;
}

.section-title {
  font-weight: 700;
  font-size: 1.75rem;
  margin-bottom: 50px;
}

.service-title {
  font-weight: 600;
  font-size: 1.1rem;
  margin-top: 20px;
}

.service-box img {
  max-width: 100%;
  height: auto;
}

.service-text {
  font-size: 0.9rem;
  color: #666;
  line-height: 1.6;
}

.learn-more {
  font-size: 0.9rem;
  font-weight: 600;
  color: #5AB1F1;
  text-decoration: none;
  position: relative; /* Để hỗ trợ pseudo-element */
  overflow: hidden; /* Ẩn phần tràn của underline */
}

.learn-more::after {
  content: '';
  position: absolute;
  bottom: 0;
  left: 0;
  width: 0;
  height: 2px; /* Độ dày của underline */
  background: #5AB1F1; /* Màu xanh dương cho underline */
  transition: width 0.5s ease-in-out; /* Hiệu ứng tràn từ từ */
  z-index: -1; /* Đặt dưới text */
}

.learn-more:hover::after {
  width: 100%; /* Tràn từ trái sang phải khi hover */
}
</style>