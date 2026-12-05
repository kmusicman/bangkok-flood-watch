<script setup lang="ts">
import { CONTENT_UPDATED } from '../data/pages'

usePageMeta({
  title: 'ติดต่อ Bangkok Flood Watch',
  description: 'ช่องทางแจ้งข้อมูลผิด เสนอแหล่งข้อมูลใหม่ แจ้งลบข้อมูล หรือติดต่อเรื่องอื่นๆ กับทีม Bangkok Flood Watch — เว็บนี้ไม่รับแจ้งเหตุฉุกเฉิน',
  path: '/contact/',
})
const ISSUES = 'https://github.com/kmusicman/bangkok-flood-watch/issues'
</script>

<template>
  <div class="page">
    <nav class="crumbs small muted"><NuxtLink to="/">หน้าแรก</NuxtLink> › ติดต่อเรา</nav>
    <article class="card prose">
      <div class="callout callout-danger">
        <b>เว็บนี้ไม่รับแจ้งเหตุหรือขอความช่วยเหลือ</b> — ถ้าต้องการความช่วยเหลือตอนนี้ โทร <a href="tel:1784">1784</a> (ปภ.) · <a href="tel:1669">1669</a> (เจ็บป่วยฉุกเฉิน)
        · <a href="tel:1555">1555</a> (กทม.) หรือดู <NuxtLink to="/links">สายด่วนทั้งหมด</NuxtLink>
      </div>

      <h2>ติดต่อทีมงาน</h2>
      <p>
        ช่องทางหลักคือ <a :href="ISSUES" target="_blank" rel="noopener">GitHub Issues ของโปรเจกต์</a> ซึ่งเป็นที่เก็บซอร์สโค้ดของเว็บนี้
        กด "New issue" แล้วเขียนเป็นภาษาไทยหรืออังกฤษก็ได้ (ต้องมีบัญชี GitHub ซึ่งสมัครได้ฟรี) ทีมงานอาสาสมัครจะตอบกลับในช่องเดียวกัน
      </p>
      <p><a class="btn btn-primary" :href="ISSUES" target="_blank" rel="noopener">เปิด GitHub Issues ↗</a></p>
      <p class="small muted">ข้อความใน GitHub Issues เป็นสาธารณะ อย่าใส่เบอร์โทร ที่อยู่ หรือข้อมูลส่วนตัวอื่นๆ</p>

      <h2>เรื่องที่ติดต่อได้</h2>
      <ul>
        <li><b>ข้อมูลผิดหรือจุดวัดค้าง</b> — บอกชื่อจุดหรือสถานี เวลาที่เห็น และสิ่งที่ผิด (แนบภาพหน้าจอได้ยิ่งดี) เราจะตรวจว่าเกิดจากเว็บเราหรือจากต้นทาง</li>
        <li><b>เสนอแหล่งข้อมูลใหม่</b> — ถ้าหน่วยงานของคุณมีข้อมูลน้ำท่วมแบบเปิดที่อยากให้แสดงบนแผนที่</li>
        <li><b>หน่วยงานเจ้าของข้อมูล</b> — ต้องการให้ปรับวิธีดึงข้อมูล ความถี่ หรือการอ้างอิงแหล่งที่มา</li>
        <li><b>แจ้งลบข้อมูล</b> — เช่น รูปหรือข้อความจากเรื่องร้องเรียนที่มีข้อมูลส่วนบุคคล (อธิบายว่าเป็นจุดไหนโดยไม่ต้องใส่ข้อมูลส่วนตัวซ้ำ)</li>
        <li><b>ข้อเสนอแนะการใช้งาน</b> — ปุ่มใช้ยาก ตัวหนังสือเล็ก หรือฟีเจอร์ที่อยากได้</li>
      </ul>

      <h2>ก่อนติดต่อ</h2>
      <p>
        คำถามที่พบบ่อยเรื่องสีบนแผนที่ ความล่าช้าของข้อมูล และป้าย "ไม่เป็นปัจจุบัน" มีคำตอบใน <NuxtLink to="/guide/how-to-read/">วิธีอ่านแผนที่น้ำท่วม</NuxtLink>
        ส่วนที่มาของเว็บและแหล่งข้อมูลอยู่ใน <NuxtLink to="/about/">เกี่ยวกับเรา</NuxtLink>
      </p>

      <p class="meta">ปรับปรุงล่าสุด {{ CONTENT_UPDATED }}</p>
    </article>
  </div>
</template>

<style scoped>
.page { display: grid; gap: 10px; }
.page > * { min-width: 0; }
</style>
