<script setup lang="ts">
import { GUIDES } from '../../data/pages'

usePageMeta({
  title: 'คู่มือรับมือน้ำท่วม: อ่านแผนที่ เตรียมตัว และขับรถผ่านน้ำท่วม',
  description: 'รวมบทความคู่มือจาก Bangkok Flood Watch: วิธีอ่านระดับน้ำและสีบนแผนที่ เช็กลิสต์เตรียมรับมือน้ำท่วม และการขับรถผ่านน้ำท่วมอย่างปลอดภัย',
  path: '/guide/',
})
</script>

<template>
  <div class="page">
    <nav class="crumbs small muted"><NuxtLink to="/">หน้าแรก</NuxtLink> › คู่มือ</nav>
    <section class="card prose">
      <p class="lead">
        บทความสั้นๆ ที่ช่วยให้ใช้ข้อมูลบนแผนที่ได้ถูกต้อง และรับมือน้ำท่วมได้ปลอดภัยขึ้น เขียนจากคำถามที่พบบ่อยของผู้ใช้เว็บในช่วงน้ำท่วมกรุงเทพฯ เดือนกันยายน 2569
      </p>
    </section>
    <NuxtLink v-for="g in GUIDES" :key="g.slug" :to="`/guide/${g.slug}/`" class="card item">
      <h2>{{ g.title }}</h2>
      <p class="muted small">{{ g.description }}</p>
      <span class="small go">อ่านต่อ →</span>
    </NuxtLink>
  </div>
</template>

<style scoped>
.page { display: grid; gap: 10px; }
.page > * { min-width: 0; }
.item { display: grid; gap: 4px; text-decoration: none; color: var(--text); }
.item h2 { font-size: 18px; margin: 0; line-height: 1.4; }
.item p { margin: 0; }
.go { color: var(--brand); font-weight: 600; }
</style>
