<template>
<footer class="footer-section">
    <div class="container text-center footer-top">
      <div class="row align-items-center">
        <div class="col-md-8 text-md-start mb-3 mb-md-0">
          <h2>Join our community by using our<br> services and grow your business.</h2>
        </div>
        <div class="col-md-4 text-md-end">
          <button class="footer-btn">Try It For Free</button>
        </div>
      </div>
    </div>

    <div class="container">
      <div class="row">
        <div class="col-md-3 mb-4">
          <div class="footer-logo">Sand<span>box</span></div>
          <p class="small">©2025 Sandbox.<br>All rights reserved.</p>
          <div class="social-icons">
            <i class="bi bi-facebook"></i>
            <i class="bi bi-twitter"></i>
            <i class="bi bi-instagram"></i>
            <i class="bi bi-linkedin"></i>
            <i class="bi bi-youtube"></i>
          </div>
        </div>

        <div class="col-md-3 mb-4">
          <h6 class="fw-bold">Get in Touch</h6>
          <p class="small mb-1">Moonshine St. 14/05<br>Light City, London,<br>United Kingdom</p>
          <p class="small mb-1">info@email.com</p>
          <p class="small">00 (123) 456 78 90</p>
        </div>

        <div class="col-md-3 mb-4 footer-links">
          <h6 class="fw-bold">Learn More</h6>
          <a href="#">About Us</a>
          <a href="#">Our Story</a>
          <a href="#">Projects</a>
          <a href="#">Terms of Use</a>
          <a href="#">Privacy Policy</a>
        </div>

        <div class="col-md-3 mb-4">
          <h6 class="fw-bold">Our Newsletter</h6>
          <p class="small">Subscribe to our newsletter to get our news & deals delivered to you.</p>
          <form class="newsletter-input">
            <input type="email" placeholder="Email Address" required>
            <button type="submit">Join</button>
          </form>
        </div>
      </div>
    </div>
  </footer>
</template>
<style scoped>
 .footer-section {
    font-family: 'Quicksand', sans-serif;
      background-color: #344054;
      color: #fff;
      position: relative;
      padding-top: 80px;
      padding-bottom: 40px;
      clip-path: ellipse(110% 100% at 50% 0%);
    }

    .footer-section h2 {
      font-weight: 700;
      font-size: 2rem;
    }

    .footer-btn {
      background: #4bb4f8;
      color: #fff;
      font-weight: 600;
      padding: 10px 28px;
      border-radius: 30px;
      border: none;
    }

    .footer-top {
      border-bottom: 1px solid rgba(255, 255, 255, 0.2);
      padding-bottom: 30px;
      margin-bottom: 30px;
    }

    .footer-logo {
      font-size: 1.5rem;
      font-weight: 700;
      margin-bottom: 15px;
    }

    .footer-logo span {
      color: #4bb4f8;
    }

    .footer-links a {
      display: block;
      color: #fff;
      text-decoration: none;
      margin-bottom: 6px;
    }

    .footer-links a:hover {
      text-decoration: underline;
    }

    .newsletter-input {
      display: flex;
    }

    .newsletter-input input {
      border-radius: 6px 0 0 6px;
      border: none;
      padding: 10px;
      flex: 1;
    }

    .newsletter-input button {
      border-radius: 0 6px 6px 0;
      border: none;
      background: #4bb4f8;
      color: #fff;
      font-weight: 600;
      padding: 0 20px;
    }

    .social-icons i {
      font-size: 1rem;
      margin-right: 8px;
      color: #fff;
      cursor: pointer;
    }

    .social-icons i:hover {
      color: #4bb4f8;
    }
</style>