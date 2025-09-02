<template>
  <div class="container">
    <!-- Left side -->
    <div class="left">
      <h1>A digital agency<br>specializing on<br><span>web design</span></h1>
      <p>
        We are an award winning design agency that<br>
        strongly believes in the power of creative ideas.
      </p>
      <a href="#" class="btn">Get Started</a>
    </div>
    <div class="right">
      <img src="/images/i21.png" alt="Logo" />
      <div class="image-text">
        <p>Trusted by over 2K+ clients across the world</p>
      </div>
    </div>
  </div>

  <!-- Logos -->
  <div class="logos">
    <div class="brand-list">
      <img src="/images/c1.png" alt="Logo" />
      <img src="/images/c2.png" alt="Logo" />
      <img src="/images/c3.png" alt="Logo" />
      <img src="/images/c4.png" alt="Logo" />
      <img src="/images/c5.png" alt="Logo" />
      <img src="/images/c6.png" alt="Logo" />
      <img src="/images/c7.png" alt="Logo"/>
    </div>
  </div>
</template>

<style scoped>
body {
  margin: 0;
  font-family: 'Quicksand', sans-serif;
  background: #ffffff;
  color: #333;
}

.container {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 40px 80px;
}

.left {
  max-width: 45%;
}

.left h1 {
  font-size: 32px;
  font-weight: bold;
  line-height: 1.2;
  color: #2c3e50;
}

.left h1 span {
  color: #3498db;
}

.left p {
  font-size: 25px;
  color: #555;
  margin: 15px 0;
  line-height: 1.5;
}

.btn {
  display: inline-block;
  padding: 12px 24px;
  background: #3498db;
  color: white;
  font-size: 14px;
  font-weight: bold;
  border-radius: 25px;
  text-decoration: none;
  transition: 0.3s;
}

.btn:hover {
  background: #2980b9;
}

.right img {
  max-width: 700px;
  margin-left: 80px;
  height: auto;
}

.image-text {
  text-align: center;
  margin-top: 25px;
  font-size: 12px;
}

.image-text p {
  font-size: 16px; /* Slightly smaller than before */
  color: #777; /* Gray color */
  margin: 0 auto; /* Center the text */
  max-width: 80%; /* Optional: limits text width for better centering */
}

.logos {
  margin-top: 30px;
  text-align: center;
  color: #555;
}

.logos .brand-list {
  display: flex;
  justify-content: center;
  gap: 70px;
  flex-wrap: wrap;
}

.logos .brand-list img {
  height: 30px;
  opacity: 0.7;
}
</style>