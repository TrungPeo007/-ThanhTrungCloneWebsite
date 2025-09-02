<template>
  <nav class="navbar navbar-expand-lg bg-white">
    <div class="container">
      <a class="navbar-brand" href="#">Sandbox</a>
      <div class="collapse navbar-collapse">
        <ul class="navbar-nav mx-auto mb-2 mb-lg-0">
          <li class="nav-item dropdown">
            <a class="nav-link dropdown-toggle" href="#" id="demosDropdown" role="button" aria-expanded="false">
              Demos <i class="fas fa-chevron-down"></i>
            </a>
            <div class="dropdown-menu" aria-labelledby="demosDropdown">
              <div class="dropdown-grid">
                <a class="dropdown-item" href="#">
                  <div class="demo-card">
                    <img src="/images/mi1.jpg" alt="Logo" />
                    <p class="demo-text"></p>
                  </div>
                </a>
                <a class="dropdown-item" href="#">
                  <div class="demo-card">
                     <img src="/images/mi2.jpg" alt="Logo" />
                    <p class="demo-text"></p>
                  </div>
                </a>
                <a class="dropdown-item" href="#">
                  <div class="demo-card">
                    <img src="/images/mi4.jpg" alt="Logo" />
                    <p class="demo-text"></p>
                  </div>
                </a>
                <a class="dropdown-item" href="#">
                  <div class="demo-card">
                    <img src="/images/mi5.jpg" alt="Logo" />
                    <p class="demo-text"></p>
                  </div>
                </a>
                 <a class="dropdown-item" href="#">
                  <div class="demo-card">
                    <img src="/images/mi6.jpg" alt="Logo" />
                    <p class="demo-text"></p>
                  </div>
                </a>
                 <a class="dropdown-item" href="#">
                  <div class="demo-card">
                    <img src="/images/mi7.jpg" alt="Logo" />
                    <p class="demo-text"></p>
                  </div>
                </a>
                  <a class="dropdown-item" href="#">
                  <div class="demo-card">
                    <img src="/images/mi8.jpg" alt="Logo" />
                    <p class="demo-text"></p>
                  </div>
                </a>
                   <a class="dropdown-item" href="#">
                  <div class="demo-card">
                    <img src="/images/mi9.jpg" alt="Logo" />
                    <p class="demo-text"></p>
                  </div>
                </a>
                   <a class="dropdown-item" href="#">
                  <div class="demo-card">
                    <img src="/images/mi10.jpg" alt="Logo" />
                    <p class="demo-text"></p>
                  </div>
                </a>
                 <a class="dropdown-item" href="#">
                  <div class="demo-card">
                    <img src="/images/mi11.jpg" alt="Logo" />
                    <p class="demo-text"></p>
                  </div>
                </a>
                  <a class="dropdown-item" href="#">
                  <div class="demo-card">
                    <img src="/images/mi12.jpg" alt="Logo" />
                    <p class="demo-text"></p>
                  </div>
                </a>
                  <a class="dropdown-item" href="#">
                  <div class="demo-card">
                    <img src="/images/mi13.jpg" alt="Logo" />
                    <p class="demo-text"></p>
                  </div>
                </a>
                  <a class="dropdown-item" href="#">
                  <div class="demo-card">
                    <img src="/images/mi14.jpg" alt="Logo" />
                    <p class="demo-text"></p>
                  </div>
                </a>
                 <a class="dropdown-item" href="#">
                  <div class="demo-card">
                    <img src="/images/mi15.jpg" alt="Logo" />
                    <p class="demo-text"></p>
                  </div>
                </a>
              </div>
            </div>
          </li>
          <li class="nav-item dropdown">
            <a class="nav-link dropdown-toggle" href="#" id="pagesDropdown" role="button" aria-expanded="false">
              Pages <i class="fas fa-chevron-down"></i>
            </a>
            <div class="dropdown-menu" aria-labelledby="pagesDropdown">
              <div class="dropdown-list">
                <a class="dropdown-item" href="#">Services</a>
                <a class="dropdown-item" href="#">About</a>
                <a class="dropdown-item" href="#">Shop</a>
                <a class="dropdown-item" href="#">Contact</a>
                <a class="dropdown-item" href="#">Career</a>
                <a class="dropdown-item" href="#">Utility</a>
                <a class="dropdown-item" href="#">Pricing</a>
                <a class="dropdown-item" href="#">One Page</a>
              </div>
            </div>
          </li>
          <li class="nav-item">
            <a class="nav-link" href="#">Projects <i class="fas fa-chevron-down"></i></a>
          </li>
          <li class="nav-item">
            <a class="nav-link" href="#">Blog <i class="fas fa-chevron-down"></i></a>
          </li>
          <li class="nav-item">
            <a class="nav-link" href="#">Blocks <i class="fas fa-chevron-down"></i></a>
          </li>
          <li class="nav-item">
            <a class="nav-link" href="#">Documentation <i class="fas fa-chevron-down"></i></a>
          </li>
        </ul>
        <button class="btn btn-contact">Contact</button>
      </div>
    </div>
  </nav>
</template>

<style scoped>
.navbar-brand {
  font-weight: 600;
  font-size: 22px;
  color: #000;
}

.nav-link {
  font-size: 15px;
  font-weight: 500;
  color: #333 !important;
}

.nav-link i {
  font-size: 10px;
  margin-left: 6px;
  color: #666;
}

.btn-contact {
  background-color: #4FC3F7;
  color: white;
  font-size: 15px;
  font-weight: 500;
  border-radius: 20px;
  cursor: pointer;
  padding: 10px 20px;
  margin-top: 3px;
  transition: all 0.3s ease;
}

.btn-contact:hover {
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2);
  transform: translateY(-2px);
}

.nav-item {
  margin-right: 15px;
}

.navbar-nav {
  gap: 15px;
}

/* Dropdown styles */
.dropdown {
  position: relative;
}

.dropdown-toggle {
  cursor: pointer;
}

.dropdown-menu {
  display: none;
  position: absolute;
  top: 100%;
  right: 50%;
  transform: translateX(72%);
  background-color: #1a1a2e;
  min-width: 900px;
  padding: 15px;
  box-shadow: 0 8px 16px rgba(0, 0, 0, 0.2);
  border: none;
  border-radius: 4px;
  z-index: 1000;
}

.dropdown:hover .dropdown-menu {
  display: block;
  margin-top: 20px;
}

/* Grid layout for demo cards */
.dropdown-grid {
  display: grid;
  grid-template-columns: repeat(6, 1fr);
  gap: 10px;
}

.demo-card {
  background-color: white;
  border-radius: 8px;
  overflow: hidden;
  text-align: center;
  padding: 5px;
  transition: transform 0.2s;
}

.demo-card:hover {
  transform: translateY(-5px);
}

.demo-img {
  width: 100%;
  height: 80px;
  object-fit: cover;
  border-radius: 4px;
}

.demo-text {
  margin: 5px 0 0;
  font-size: 12px;
  color: #333;
  font-weight: 500;
}

.dropdown-item {
  text-decoration: none;
  color: inherit;
}

/* Dropdown list styles for Pages */
.dropdown-list {
  display: flex;
  flex-direction: column;
  gap: 5px;
  background-color: white;
  padding: 10px;
  border-radius: 4px;
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
  min-width: 150px;
}

.dropdown-list .dropdown-item {
  padding: 8px 15px;
  color: #333;
  font-size: 14px;
  background-color: transparent;
  border-radius: 4px;
  transition: background-color 0.2s;
}

.dropdown-list .dropdown-item:hover {
  background-color: #f5f5f5;
}
</style>