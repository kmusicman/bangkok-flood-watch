<script setup lang="ts">
// หน้า SEO รายจังหวัด: /province/<slug>/ — "น้ำท่วม <จังหวัด> วันนี้" + แดชบอร์ดกรองจังหวัดนั้น
import { PROVINCES, provinceBySlug } from '../../data/areas'
import areaStatic from '../../data/areas-static.json'

const route = useRoute()
const area = provinceBySlug(String(route.params.province))
if (!area) throw createError({ statusCode: 404, statusMessage: 'ไม่พบจังหวัดนี้', fatal: true })

// ชื่อสถานี/อำเภอจาก scripts/build-static-pages.ts (ข้อความคงที่ใน HTML — ไม่มีค่าที่วัดได้ ค่าสดอยู่ในแดชบอร์ด)
type StationRow = { name: string; district: string; agency: string }
const st = (areaStatic as unknown as { provinces: Record<string, { stations: StationRow[]; stationCount: number; districts: string[] }> }).provinces[area.th] ?? { stations: [], stationCount: 0, districts: [] }
// การไฟฟ้านครหลวงดูแล กทม. นนทบุรี สมุทรปราการ; จังหวัดอื่นเป็นการไฟฟ้าส่วนภูมิภาค
const power = ['นนทบุรี', 'สมุทรปราการ'].includes(area.th) ? { number: '1130', name: 'การไฟฟ้านครหลวง' } : { number: '1129', name: 'การไฟฟ้าส่วนภูมิภาค' }
const url = `https://bangkokflood.com/province/${area.slug}/`
const title = `น้ำท่วม${area.th} วันนี้ — ระดับน้ำ ฝน และพื้นที่น้ำท่วมจากดาวเทียม | Bangkok Flood Watch`
const description = `เช็กสถานการณ์น้ำท่วมจังหวัด${area.th} (${area.en}) แบบเรียลไทม์: ระดับน้ำสถานีวัด${st.stationCount ? ` ${st.stationCount} แห่ง` : ''} ฝนสะสม 24 ชม. และพื้นที่น้ำท่วมจากดาวเทียม GISTDA อัปเดตทุก 10 นาที`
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
    <nav class="crumbs small muted"><NuxtLink to="/">หน้าแรก</NuxtLink> › <NuxtLink to="/province/">รายจังหวัด</NuxtLink> › {{ area.th }}</nav>

    <FloodDashboard :province="area.th" />

    <section class="card about">
    <h2>เกี่ยวกับข้อมูลจังหวัด{{ area.th }}</h2>
    <p class="muted small">
      ระดับน้ำ ฝนสะสม 24 ชั่วโมง และพื้นที่น้ำท่วมจากดาวเทียมในจังหวัด{{ area.th }} ({{ area.en }}) จากคลังข้อมูลน้ำแห่งชาติ (สสน.) และ GISTDA — อัปเดตทุก 10 นาที
      รายการด้านล่างกรองเฉพาะจังหวัดนี้ให้แล้ว (เลือกอำเภอเพิ่มได้) · เปิดชั้น "ดาวเทียม GISTDA" บนแผนที่เพื่อดูพื้นที่ที่น้ำท่วมจริง
    </p>
    </section>

    <section class="card facts">
      <h2>สถานีวัดระดับน้ำและสายด่วนจังหวัด{{ area.th }}</h2>
      <template v-if="st.stations.length">
        <p class="small">
          คลังข้อมูลน้ำแห่งชาติมีสถานีวัดระดับน้ำในจังหวัด{{ area.th }}ที่ส่งข้อมูลเข้าระบบ {{ st.stationCount }} แห่ง ครอบคลุม {{ st.districts.length }} อำเภอ
          ({{ st.districts.join(', ') }}) ค่าล่าสุดและระยะห่างจากตลิ่งของแต่ละสถานีอยู่ในแผนที่และรายการด้านบน — สีแดงคือน้ำล้นตลิ่งแล้ว
        </p>
        <div class="table-wrap">
          <table>
            <thead><tr><th>สถานี</th><th>อำเภอ</th><th>หน่วยงาน</th></tr></thead>
            <tbody>
              <tr v-for="s in st.stations" :key="s.name"><td>{{ s.name }}</td><td>{{ s.district || '—' }}</td><td>{{ s.agency || '—' }}</td></tr>
            </tbody>
          </table>
        </div>
        <p v-if="st.stationCount > st.stations.length" class="small muted">แสดง {{ st.stations.length }} จาก {{ st.stationCount }} สถานี — ดูทั้งหมดได้ในรายการด้านบน</p>
      </template>
      <p v-else class="small">
        ในชุดข้อมูลของคลังข้อมูลน้ำแห่งชาติยังไม่มีสถานีวัดระดับน้ำหลักในจังหวัด{{ area.th }} — ให้ดูฝนสะสม 24 ชั่วโมงและภาพดาวเทียม GISTDA บนแผนที่
        และติดตามประกาศของจังหวัดประกอบ ไม่มีจุดวัดไม่ได้แปลว่าไม่มีน้ำท่วม
      </p>
      <p class="small">
        สายด่วนจังหวัด{{ area.th }}: ขอความช่วยเหลือ/อพยพ <a href="tel:1784">1784</a> · เจ็บป่วยฉุกเฉิน <a href="tel:1669">1669</a>
        · ไฟรั่ว/ไฟดับ <a :href="`tel:${power.number}`">{{ power.number }}</a> ({{ power.name }}) · ทางหลวง <a href="tel:1586">1586</a> · ทางหลวงชนบท <a href="tel:1146">1146</a>
      </p>
      <p class="small">
        อ่านเพิ่ม: <NuxtLink to="/guide/how-to-read/">วิธีอ่านระดับน้ำเทียบตลิ่ง</NuxtLink> · <NuxtLink to="/guide/flood-safety/">เตรียมรับมือน้ำท่วม</NuxtLink>
        · <NuxtLink to="/guide/driving/">ขับรถผ่านน้ำท่วม</NuxtLink>
      </p>
    </section>

    <section class="areas card">
      <h2>จังหวัดอื่น</h2>
      <div class="chips">
        <NuxtLink to="/bangkok/" class="chip">กรุงเทพฯ (รายเขต)</NuxtLink>
        <NuxtLink v-for="a in PROVINCES" :key="a.slug" :to="`/province/${a.slug}/`" class="chip" :aria-current="a.slug === area.slug ? 'page' : undefined">{{ a.th }}</NuxtLink>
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
.table-wrap { overflow-x: auto; max-height: 420px; overflow-y: auto; border: 1px solid var(--border); border-radius: 10px; }
table { width: 100%; border-collapse: collapse; font-size: 14px; }
th, td { padding: 6px 10px; text-align: left; border-bottom: 1px solid var(--border); }
th { position: sticky; top: 0; background: var(--chip); }
.area p { margin: 0; }
.areas h2 { font-size: 16px; margin: 0 0 8px; }
.chips { display: flex; flex-wrap: wrap; gap: 6px; }
.chips .chip { text-decoration: none; min-height: 32px; padding: 4px 10px; font-size: 13px; }
.chips .chip[aria-current] { background: var(--brand); color: #fff; border-color: transparent; }
</style>
