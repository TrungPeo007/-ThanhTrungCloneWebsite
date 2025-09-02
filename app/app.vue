<template>
  <div>
    <Navbar />
    <Header />
    <SectionServices />
    <OurStrategy />
    <Question />
    <Introduce />
    <Slideshowprojects />
    <!-- <HomeSection /> -->
    <HappyCustomer />
    <FAQSection />
    <Footer />
  </div>
</template>

<script setup>
import Navbar from '~/components/Navbar.vue';
import Header from './components/Header.vue';
import SectionServices from './components/SectionServices.vue';
import OurStrategy from './components/OurStrategy.vue';
import Question from './components/Question.vue';
import Introduce from './components/Introduce.vue';
import Slideshowprojects from './components/Slideshowprojects.vue'; // Cập nhật logic
import HomeSection from './components/HomeSection.vue';
import HappyCustomer from './components/HappyCustomer.vue';
import FAQSection from './components/FAQSection.vue';
import Footer from './components/Footer.vue';
</script>