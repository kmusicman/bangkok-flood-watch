<script setup lang="ts">
// โครงหน้าบทความคู่มือ: breadcrumb → เนื้อหา (slot) → บทความอื่น → โฆษณา 1 ช่องท้ายบทความ
import { CONTENT_UPDATED, GUIDES, guideBySlug } from '../data/pages'

const props = defineProps<{ slug: string }>()
const guide = guideBySlug(props.slug)!
const others = GUIDES.filter((g) => g.slug !== props.slug)
usePageMeta({ title: guide.title, description: guide.description, path: `/guide/${guide.slug}/`, article: true })
</script>

<template>
  <div class="page">
    <nav class="crumbs small muted"><NuxtLink to="/">หน้าแรก</NuxtLink> › <NuxtLink to="/guide/">คู่มือ</NuxtLink> › {{ guide.short }}</nav>

    <article class="card prose">
      <slot />
      <p class="meta">ปรับปรุงล่าสุด {{ CONTENT_UPDATED }} · เรียบเรียงโดยทีม Bangkok Flood Watch (<NuxtLink to="/about/">เกี่ยวกับเรา</NuxtLink>)
        · ข้อมูลนี้เป็นคำแนะนำทั่วไป ในเหตุฉุกเฉินให้ทำตามคำสั่งของเจ้าหน้าที่ และโทร <a href="tel:1784">1784</a> / <a href="tel:1669">1669</a></p>
    </article>

    <section class="card more">
      <h2>อ่านต่อ</h2>
      <ul>
        <li v-for="g in others" :key="g.slug"><NuxtLink :to="`/guide/${g.slug}/`">{{ g.title }}</NuxtLink></li>
        <li><NuxtLink to="/">เปิดแผนที่น้ำท่วมวันนี้</NuxtLink> · <NuxtLink to="/links">สายด่วนและลิงก์หน่วยงาน</NuxtLink></li>
      </ul>
    </section>

    <AdSlot />
  </div>
</template>

<style scoped>
.page { display: grid; gap: 10px; }
.page > * { min-width: 0; }
.more h2 { font-size: 17px; margin: 0 0 6px; }
.more ul { margin: 0; padding-left: 20px; display: grid; gap: 4px; }
</style>
