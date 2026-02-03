<script setup lang="ts">
type SkeletonSection = 'title' | 'icon' | 'temperature' | 'humidity' | 'wind'

type Props = {
  section: SkeletonSection
}

defineProps<Props>()
</script>

<template>
  <template v-if="section === 'title'">
    <el-skeleton-item
      variant="h1"
      :class="$style.location"
    />
    <el-skeleton-item
      variant="text"
      :class="$style.description"
    />
  </template>

  <el-skeleton-item
    v-else-if="section === 'icon'"
    variant="image"
    :class="$style.icon"
  />

  <template v-else-if="section === 'temperature'">
    <el-skeleton-item
      variant="h1"
      :class="$style.temperature"
    />
    <el-skeleton-item
      variant="text"
      :class="$style.feelsLike"
    />
  </template>

  <template v-else-if="section === 'humidity'">
    <el-skeleton-item
      variant="text"
      :class="$style.metricLabel"
    />
    <el-skeleton-item
      variant="text"
      :class="$style.metricValue"
    />
  </template>

  <template v-else>
    <el-skeleton-item
      variant="text"
      :class="$style.metricLabel"
    />
    <el-skeleton-item
      variant="text"
      :class="$style.metricValue"
    />
  </template>
</template>

<style module lang="scss" src="./WeatherCardSkeleton.module.scss" />
