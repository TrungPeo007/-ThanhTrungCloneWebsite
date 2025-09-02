<template>
  <section class="section">
    <div class="container">
      <div class="row g-5 align-items-start">
        <div class="col-lg-5 intro-col">
          <div class="eyebrow mb-3">COMPANY FACTS</div>
          <h1 class="headline mb-3">We are proud of<br />our design team</h1>
          <p class="lead-muted">Just sit back and relax while we take care of your business needs for you.</p>
        </div>
        <div class="col-lg-7">
          <div class="d-flex flex-wrap stat-wrap">
            <div class="stat flex-fill">
              <div class="icon"><span class="square"></span></div>
              <div class="value">1000+</div>
              <div class="label">Completed Projects</div>
            </div>
            <div class="stat flex-fill">
              <div class="icon"><span class="square"></span></div>
              <div class="value">50K+</div>
              <div class="label">Happy Customers</div>
            </div>
            <div class="stat flex-fill">
              <div class="icon"><span class="square"></span></div>
              <div class="value">20+</div>
              <div class="label">Awards Won</div>
            </div>
          </div>
        </div>
      </div>

      <div class="stack-xl"></div>

      <div class="row g-4 row-cols-1 row-cols-md-2 row-cols-lg-4">
        <!-- Card 1 -->
        <div class="col">
          <div class="team-card h-100">
            <img class="avatar" src="/images/te1.jpg" alt="Coriss Ambady" />
            <h5 class="mb-1" style="font-weight:600;">Coriss Ambady</h5>
            <div class="role mb-3">FINANCIAL ANALYST</div>
            <p class="bio mb-4">Fermentum massa justo sit amet risus morbi leo.</p>
            <div class="social">
              <span class="chip-icon chip-blue" title="social"></span>
              <span class="chip-icon chip-cyan" title="social"></span>
              <span class="chip-icon chip-pink" title="social"></span>
            </div>
          </div>
        </div>

        <!-- Card 2 -->
        <div class="col">
          <div class="team-card h-100">
            <img class="avatar" src="/images/te2.jpg" alt="Cory Zamora" />
            <h5 class="mb-1" style="font-weight:600;">Cory Zamora</h5>
            <div class="role mb-3">MARKETING SPECIALIST</div>
            <p class="bio mb-4">Fermentum massa justo sit amet risus morbi leo.</p>
            <div class="social">
              <span class="chip-icon chip-blue"></span>
              <span class="chip-icon chip-cyan"></span>
              <span class="chip-icon chip-pink"></span>
            </div>
          </div>
        </div>

        <!-- Card 3 -->
        <div class="col">
          <div class="team-card h-100">
            <img class="avatar" src="/images/te3.jpg" alt="Nikolas Brooten" />
            <h5 class="mb-1" style="font-weight:600;">Nikolas Brooten</h5>
            <div class="role mb-3">SALES MANAGER</div>
            <p class="bio mb-4">Fermentum massa justo sit amet risus morbi leo.</p>
            <div class="social">
              <span class="chip-icon chip-blue"></span>
              <span class="chip-icon chip-cyan"></span>
              <span class="chip-icon chip-pink"></span>
            </div>
          </div>
        </div>

        <!-- Card 4 -->
        <div class="col">
          <div class="team-card h-100">
            <img class="avatar" src="/images/te4.jpg" alt="Jackie Sanders" />
            <h5 class="mb-1" style="font-weight:600;">Jackie Sanders</h5>
            <div class="role mb-3">INVESTMENT PLANNER</div>
            <p class="bio mb-4">Fermentum massa justo sit amet risus morbi leo.</p>
            <div class="social">
              <span class="chip-icon chip-blue"></span>
              <span class="chip-icon chip-cyan"></span>
              <span class="chip-icon chip-pink"></span>
            </div>
          </div>
        </div>
      </div>

      <div class="stack-lg"></div>
    </div>
  </section>
</template>

<style scoped>
  :root {
    --primary-ink: #141b2d;
    --muted-ink: #6b7a90;
    --accent: #2a8cff;
    --chip: #eaf3ff;
    --card-shadow: 0 20px 40px rgba(10, 41, 70, 0.06);
  }

  body {
     background-color: #f9fcff; color: var(--primary-ink);
     font-family: 'Quicksand', sans-serif;    
    }

  .section { padding: 64px 0 32px; }

  .eyebrow {
    letter-spacing: 0.12em;
    font-weight: 600; /* giảm từ 700 */
    font-size: 0.85rem;
    color: #58a6ff;
  }

  .headline {
    font-weight: 600; /* giảm từ 800 */
    font-size: clamp(2rem, 3.8vw, 3.25rem);
    line-height: 1.15;
  }

  .lead-muted { color: var(--muted-ink); max-width: 560px; }

  /* Stats */
  .stat-wrap { gap: clamp(24px, 5vw, 80px); }
  .stat { text-align: center; }
  .stat .icon {
    width: 72px;
    height: 72px;
    display: grid;
    place-items: center;
    border-radius: 50%;
    background: var(--chip);
    margin: 0 auto 14px;
    position: relative;
  }
  .stat .icon .square {
    width: 22px;
    height: 22px;
    border-radius: 6px;
    border: 2px solid #9ecbff;
  }
  .stat .value {
    font-weight: 600; /* giảm từ 800 */
    font-size: clamp(2rem, 3vw, 2.5rem);
  }
  .stat .label { color: var(--muted-ink); margin-top: 4px; }

  /* Cards */
  .team-card {
    border: 0;
    border-radius: 22px; /* Đã áp dụng bo góc */
    box-shadow: var(--card-shadow);
    padding: 32px 28px;
    background: #fff; /* Nền trắng đã được áp dụng */
    height: 100%;
    transition: transform 0.3s ease; /* Thêm hiệu ứng hover nhẹ */
  }

  .team-card:hover {
    transform: translateY(-5px); /* Nổi lên khi hover */
  }

  .avatar {
    width: 90px;
    height: 90px;
    border-radius: 50%;
    display: block;
    margin-bottom: 16px;
    object-fit: cover;
  }
  .role {
    font-size: 0.9rem;
    letter-spacing: 0.08em;
    color: #8aa0b7;
    font-weight: 500; /* giảm từ 700 */
  }
  .bio { color: var(--muted-ink); font-weight: 400; }

  .social { display: flex; gap: 14px; }
  .chip-icon {
    width: 16px;
    height: 16px;
    border-radius: 4px;
    border: 2px solid currentColor;
    display: inline-block;
  }
  .chip-blue { color: #6fb6ff; }
  .chip-cyan { color: #7be0ff; }
  .chip-pink { color: #ff9ac2; }

  /* Helpers for spacing similar to the reference */
  .stack-lg { margin-top: 40px; }
  .stack-xl { margin-top: 56px; }

  @media (min-width: 992px) {
    .intro-col { padding-right: 56px; }
  }
</style>