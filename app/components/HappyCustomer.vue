<template>
<section class="py-5">
    <div class="container text-center">
      <h6 class="text-primary fw-bold">HAPPY CUSTOMERS</h6>
      <h2 class="fw-bold mb-5">
        Don't take our word for it. See what <br> customers are saying about us.
      </h2>
      <div class="row justify-content-center g-4">
        <!-- Card 1 -->
        <div class="col-md-4">
          <div class="card testimonial-card">
            <div class="stars">★★★★★</div>
            <p>“Vivamus sagittis lacus vel augue laoreet rutrum faucibus dolor auctor. Vestibulum id ligula porta felis euismod semper. Cras justo odio dapibus facilisis sociis natoque penatibus.”</p>
            <div class="d-flex align-items-center">
             <img src="/images/te1.jpg" alt="Logo" />
              <div>
                <div class="testimonial-author">Coriss Ambady</div>
                <div class="testimonial-role">Financial Analyst</div>
              </div>
            </div>
          </div>
        </div>
        <!-- Card 2 (giữa thụt xuống) -->
        <div class="col-md-4 middle-card">
          <div class="card testimonial-card">
            <div class="stars">★★★★★</div>
            <p>“Fusce dapibus, tellus ac cursus tortor mauris condimentum fermentum massa justo sit amet. Vivamus sagittis lacus vel augue laoreet rutrum faucibus dolor auctor.”</p>
            <div class="d-flex align-items-center">
              <img src="/images/te2.jpg" alt="Logo" />
              <div>
                <div class="testimonial-author">Cory Zamora</div>
                <div class="testimonial-role">Marketing Specialist</div>
              </div>
            </div>
          </div>
        </div>
        <!-- Card 3 -->
        <div class="col-md-4">
          <div class="card testimonial-card">
            <div class="stars">★★★★★</div>
            <p>“Curabitur blandit tempus porttitor. Vivamus sagittis lacus vel augue laoreet rutrum faucibus dolor auctor. Nullam quis risus eget porta ac consectetur vestibulum.”</p>
            <div class="d-flex align-items-center">
              <img src="/images/te3.jpg" alt="Logo" />
              <div>
                <div class="testimonial-author">Nikolas Brooten</div>
                <div class="testimonial-role">Sales Manager</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Hàng dưới -->
      <div class="row justify-content-center g-4 mt-2">
        <!-- Card 4 -->
        <div class="col-md-4">
          <div class="card testimonial-card">
            <div class="stars">★★★★★</div>
            <p>“Etiam adipiscing tincidunt elit convallis felis suscipit ut. Phasellus rhoncus tincidunt auctor. Nullam eu sagittis mauris. Donec non dolor ac elit aliquam tincidunt at ut sapien.”</p>
            <div class="d-flex align-items-center">
               <img src="/images/te5.jpg" alt="Logo" />
              <div>
                <div class="testimonial-author">Coriss Ambady</div>
                <div class="testimonial-role">Financial Analyst</div>
              </div>
            </div>
          </div>
        </div>
        <!-- Card 5 (giữa thụt xuống) -->
        <div class="col-md-4 middle-card">
          <div class="card testimonial-card">
            <div class="stars">★★★★★</div>
            <p>“Donec id elit non mi porta gravida at eget metus. Nulla vitae elit libero, a pharetra augue. Cum sociis natoque penatibus et magnis dis parturient montes.”</p>
            <div class="d-flex align-items-center">
             <img src="/images/te6.jpg" alt="Logo" />
              <div>
                <div class="testimonial-author">Laura Widerski</div>
                <div class="testimonial-role">Sales Specialist</div>
              </div>
            </div>
          </div>
        </div>
        <!-- Card 6 -->
        <div class="col-md-4">
          <div class="card testimonial-card">
            <div class="stars">★★★★★</div>
            <p>“Maecenas sed diam eget risus varius blandit sit amet non magna. Cum sociis natoque penatibus magnis dis montes, nascetur ridiculus mus. Donec sed odio dui.”</p>
            <div class="d-flex align-items-center">
              <img src="/images/te4.jpg" alt="Logo" />
              <div>
                <div class="testimonial-author">Jackie Sanders</div>
                <div class="testimonial-role">Investment Planner</div>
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
      box-shadow: 0 4px 12px rgba(0,0,0,0.08);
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
    /* Giúp card dài hơn, hẹp ngang lại */
    .col-md-4 {
      max-width: 320px;
    }
    /* Card giữa thụt xuống */
    .middle-card {
      max-height: 300px;
      padding: 20px;
      height: 100%;
      margin-top: 100px;
    }
</style>