<script setup lang="ts">
import Header from '@/components/Common/Header/Header/Header.vue'
import Footer from '@/components/Common/Footer/Footer.vue'
</script>

<template>
  <div :class="$style.layout">
    <Header />

    <main :class="$style.main">
      <slot />
    </main>

    <Footer />
  </div>
</template>

<style module lang="scss" src="./MainLayout.module.scss" />
