<script setup lang="ts">
import WeatherPage from '@/pages/WeatherPage/WeatherPage.vue'
import MainLayout from '@/layouts/MainLayout.vue'
</script>

<template>
  <el-config-provider size="large">
    <MainLayout>
      <WeatherPage />
    </MainLayout>
  </el-config-provider>
</template>
