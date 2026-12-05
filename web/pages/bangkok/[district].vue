<script setup lang="ts">
// หน้า SEO รายเขต กทม.: /bangkok/<slug>/ — title/h1/ข้อความคงที่ตรงคำค้น "น้ำท่วม <เขต> วันนี้" + แดชบอร์ดกรองเขตนั้น
import { BANGKOK_DISTRICTS, BANGKOK_TH, districtBySlug } from '../../data/areas'
import areaStatic from '../../data/areas-static.json'

const route = useRoute()
const area = districtBySlug(String(route.params.district))
if (!area) throw createError({ statusCode: 404, statusMessage: 'ไม่พบเขตนี้', fatal: true })

// ชื่อจุดวัดจาก scripts/build-static-pages.ts (ข้อความคงที่ใน HTML — ไม่มีค่าที่วัดได้ ค่าสดอยู่ในแดชบอร์ด)
const st = (areaStatic as { districts: Record<string, { sensors: string[]; stations: string[] }> }).districts[area.th] ?? { sensors: [], stations: [] }
const url = `https://bangkokflood.com/bangkok/${area.slug}/`
const title = `น้ำท่วม${area.th} วันนี้ — แผนที่น้ำท่วมเขต${area.th} กรุงเทพฯ | Bangkok Flood Watch`
const description = `เช็กน้ำท่วมเขต${area.th} (${area.en}) กรุงเทพมหานคร แบบเรียลไทม์: ถนนที่น้ำท่วมจากเซนเซอร์สำนักการระบายน้ำ${st.sensors.length ? ` ${st.sensors.length} จุด` : ''} เรื่องร้องเรียนจากประชาชน (Traffy) และภาพดาวเทียม อัปเดตทุก 10 นาที`
useHead({
  title,
  meta: [
    { name: 'description', content: description },
    { property: 'og:title', content: title },
    { property: 'og:description', content: description },
    { property: 'og:url', content: url },
  ],
  link: [{ rel: 'canonical', href: url }],
})
</script>

<template>
  <div class="area">
    <nav class="crumbs small muted"><NuxtLink to="/">หน้าแรก</NuxtLink> › <NuxtLink to="/bangkok/">กทม. รายเขต</NuxtLink> › เขต{{ area.th }}</nav>

    <FloodDashboard :province="BANGKOK_TH" :district="area.th" />

    <section class="card about">
    <h2>เกี่ยวกับข้อมูลเขต{{ area.th }}</h2>
    <p class="muted small">
      แผนที่และรายการจุดน้ำท่วมในเขต{{ area.th }} กรุงเทพมหานคร ({{ area.en }}) รวมจากข้อมูลทางการ: เซนเซอร์วัดระดับน้ำบนถนนของสำนักการระบายน้ำ กทม.,
      เรื่องร้องเรียนน้ำท่วมจากประชาชนผ่าน Traffy Fondue และพื้นที่น้ำท่วมจากดาวเทียม GISTDA — อัปเดตทุก 10 นาที
      รายการด้านล่างกรองเฉพาะเขตนี้ให้แล้ว (เปลี่ยนเขตได้ในช่องเลือก)
    </p>
    </section>

    <section class="card facts">
      <h2>จุดวัดน้ำและสายด่วนของเขต{{ area.th }}</h2>
      <template v-if="st.sensors.length">
        <p class="small">
          สำนักการระบายน้ำ กทม. มีเซนเซอร์วัดความสูงน้ำบนถนนในเขต{{ area.th }} {{ st.sensors.length }} จุด ตามรายชื่อด้านล่าง
          ค่าล่าสุดของแต่ละจุดอยู่ในแผนที่และรายการด้านบน — 0 ซม. คือถนนแห้ง 10–19 ซม. เป็นสีส้ม และตั้งแต่ 20 ซม. เป็นสีแดง
        </p>
        <ul class="cols small">
          <li v-for="s in st.sensors" :key="s">{{ s }}</li>
        </ul>
      </template>
      <p v-else class="small">
        ในชุดข้อมูลของ กทม. ยังไม่มีเซนเซอร์วัดน้ำท่วมถนนในเขต{{ area.th }} — ให้ดูเรื่องร้องเรียนจากประชาชน (Traffy Fondue) ในรายการด้านบน
        เปิดชั้นภาพดาวเทียม GISTDA สำหรับน้ำท่วมขังเป็นวงกว้าง และดูเซนเซอร์ในเขตข้างเคียงประกอบ ไม่มีจุดวัดไม่ได้แปลว่าไม่มีน้ำท่วม
      </p>
      <p v-if="st.stations.length" class="small">สถานีวัดระดับน้ำของคลังข้อมูลน้ำแห่งชาติในเขตนี้: {{ st.stations.join(' · ') }}</p>
      <p class="small">
        สายด่วนในเขต{{ area.th }}: แจ้งน้ำท่วมขัง/ท่อตัน <a href="tel:1555">1555</a> (กทม.) · ไฟรั่ว/ไฟดับ <a href="tel:1130">1130</a> (การไฟฟ้านครหลวง)
        · ขอความช่วยเหลือ/อพยพ <a href="tel:1784">1784</a> · เจ็บป่วยฉุกเฉิน <a href="tel:1669">1669</a>
      </p>
      <p class="small">
        อ่านเพิ่ม: <NuxtLink to="/guide/how-to-read/">วิธีอ่านแผนที่และระดับสี</NuxtLink> · <NuxtLink to="/guide/driving/">ขับรถผ่านน้ำท่วม</NuxtLink>
        · <NuxtLink to="/guide/flood-safety/">เตรียมรับมือน้ำท่วม</NuxtLink>
      </p>
    </section>

    <section class="areas card">
      <h2>เขตอื่นใน กทม.</h2>
      <div class="chips">
        <NuxtLink v-for="a in BANGKOK_DISTRICTS" :key="a.slug" :to="`/bangkok/${a.slug}/`" class="chip" :aria-current="a.slug === area.slug ? 'page' : undefined">{{ a.th }}</NuxtLink>
      </div>
    </section>
  </div>
</template>

<style scoped>
.area { display: grid; gap: 10px; }
.area > * { min-width: 0; }
.about { display: grid; gap: 6px; }
.about h2, .facts h2 { font-size: 17px; margin: 0; }
.facts { display: grid; gap: 8px; }
.cols { margin: 0; padding-left: 20px; columns: 2 220px; column-gap: 24px; }
.cols li { break-inside: avoid; margin-bottom: 2px; }
.area p { margin: 0; }
.areas h2 { font-size: 16px; margin: 0 0 8px; }
.chips { display: flex; flex-wrap: wrap; gap: 6px; }
.chips .chip { text-decoration: none; min-height: 32px; padding: 4px 10px; font-size: 13px; }
.chips .chip[aria-current] { background: var(--brand); color: #fff; border-color: transparent; }
</style>
