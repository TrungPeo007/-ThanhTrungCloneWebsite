<template>
  <section class="py-5">
    <div class="container">
      <div class="row align-items-center">
        <!-- Left -->
        <div class="col-md-6 mb-4 mb-md-0">
          <p class="section-subtitle">Our Strategy</p>
          <h2 class="section-title">Here are 3 working steps to<br>organize our projects.</h2>
          <p class="section-text">
            Aenean eu leo quam. Pellentesque ornare sem lacinia quam venenatis vestibulum. Etiam porta sem malesuada magna mollis euismod. 
            Nullam id dolor id nibh ultricies vehicula ut id elit. Nullam quis risus eget urna mollis.
          </p>
          <p class="section-text">
            Nullam id dolor id nibh ultricies vehicula ut id elit. Vestibulum id ligula porta felis euismod semper. 
            Aenean lacinia bibendum nulla sed consectetur.
          </p>
          <button class="btn btn-learn">Learn More</button>
        </div>
        <!-- Right -->
        <div class="col-md-6">
          <div class="step-box step-1">
            <div class="step-number">01</div>
            <div>
              <h5 class="step-title">Collect Ideas</h5>
              <p class="step-text">Nulla vitae elit libero pharetra augue dapibus.</p>
            </div>
          </div>
          <div class="step-box step-2">
            <div class="step-number">02</div>
            <div>
              <h5 class="step-title">Data Analysis</h5>
              <p class="step-text">Vivamus sagittis lacus vel augue laoreet.</p>
            </div>
          </div>
          <div class="step-box step-3">
            <div class="step-number">03</div>
            <div>
              <h5 class="step-title">Finalize Product</h5>
              <p class="step-text">Cras mattis consectetur purus sit amet.</p>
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
  background-color: #ffffff;
  color: #444;
}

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
  transition: all 0.3s ease; /* Hiệu ứng mượt cho button */
  position: relative; /* Để hỗ trợ pseudo-element */
  overflow: hidden; /* Ẩn phần tràn của underline */
  z-index: 1; /* Đảm bảo button nằm trên underline */
}

.btn-learn:hover {
  background-image: linear-gradient(45deg, #5e9edf, #2980b9); /* Gradient khi hover */
  transform: translateY(-3px); /* Nổi lên khi hover */
  box-shadow: 0 5px 15px rgba(94, 158, 223, 0.4); /* Bóng nổi bật */
}

.btn-learn::after {
  content: '';
  position: absolute;
  bottom: 0;
  left: 0;
  width: 0;
  height: 2px; /* Độ dày của underline */
  background: #fff; /* Màu underline */
  transition: width 0.5s ease-in-out; /* Tạo hiệu ứng tràn từ từ */
  z-index: -1; /* Đặt dưới button */
}

.btn-learn:hover::after {
  width: 100%; /* Tràn từ trái sang phải khi hover */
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