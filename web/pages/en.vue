<script setup lang="ts">
// English landing page for "bangkok flood map" queries — dashboard UI itself stays Thai (numbers/colours are universal)
const url = 'https://bangkokflood.com/en/'
const title = 'Bangkok Flood Map Today — Live Flooded Roads, Water Levels & Satellite Flood Extent | Bangkok Flood Watch'
const description = 'Real-time Bangkok and Thailand flood map: flooded roads from BMA street sensors, river levels and 24-hour rainfall from the National Hydroinformatics Institute, citizen flood reports (Traffy Fondue) and GISTDA satellite flood extent. Updated every 10 minutes. Free, no app needed.'
useHead({
  htmlAttrs: { lang: 'en' },
  title,
  meta: [
    { name: 'description', content: description },
    { property: 'og:title', content: title },
    { property: 'og:description', content: description },
    { property: 'og:url', content: url },
    { property: 'og:locale', content: 'en_US' },
    { name: 'twitter:title', content: 'Bangkok Flood Map Today — live flooded roads & water levels' },
    { name: 'twitter:description', content: description },
  ],
  link: [
    { rel: 'canonical', href: url },
    { rel: 'alternate', hreflang: 'en', href: url },
    { rel: 'alternate', hreflang: 'th', href: 'https://bangkokflood.com/' },
    { rel: 'alternate', hreflang: 'x-default', href: 'https://bangkokflood.com/' },
  ],
})
</script>

<template>
  <div class="en">
    <FloodDashboard />

    <section class="intro card">
      <h2>About this map</h2>
      <p class="muted small">
        This page combines official Thai flood data on one map, refreshed automatically every 10 minutes:
        <b>street flood sensors</b> from the Bangkok Metropolitan Administration (water depth in cm on major roads),
        <b>river levels and 24-hour rainfall</b> nationwide from the National Hydroinformatics Institute (HII),
        <b>citizen flood reports with photos</b> from Traffy Fondue, and <b>satellite-detected flood extent</b> (1/3/7/30 days) from GISTDA.
        Colours: red = critical, orange = warning, amber = watch, green = normal. Tap any marker or list item for details.
        The dashboard labels are in Thai; the map and numbers need no translation.
      </p>
      <p class="muted small">
        <b>Emergency numbers (Thailand):</b> <a href="tel:1784">1784</a> Disaster Prevention &amp; Mitigation (rescue/evacuation) ·
        <a href="tel:1669">1669</a> medical emergency · <a href="tel:1555">1555</a> Bangkok city hotline · <a href="tel:1155">1155</a> Tourist Police.
        This is a volunteer-run aggregator, not a government service — always confirm with the authorities before travelling.
      </p>
    </section>

    <section class="intro card">
      <h2>How to read the map</h2>
      <p class="muted small">Every marker uses the same four colours, but each data layer has its own thresholds:</p>
      <div class="table-wrap">
        <table class="small">
          <thead><tr><th>Layer</th><th>Unit</th><th><span class="dot dot-watch" /> Watch</th><th><span class="dot dot-warning" /> Warning</th><th><span class="dot dot-critical" /> Critical</th></tr></thead>
          <tbody>
            <tr><td>Bangkok street flood sensors (BMA)</td><td>cm of water on the road</td><td>1–9 cm</td><td>10–19 cm</td><td>20 cm or more</td></tr>
            <tr><td>River gauges (HII, nationwide)</td><td>m above mean sea level</td><td>70–90% of bank height</td><td>90% or more</td><td>overflowing the bank</td></tr>
            <tr><td>24-hour rainfall (HII)</td><td>mm</td><td>over 35 mm (heavy rain)</td><td>over 90 mm (very heavy)</td><td>over 150 mm</td></tr>
            <tr><td>Citizen reports (Traffy Fondue)</td><td>—</td><td>open flood report</td><td>report mentions impassable road, water in homes, knee-deep</td><td>—</td></tr>
          </tbody>
        </table>
      </div>
      <p class="muted small">
        River levels are elevations (metres above mean sea level), <b>not water depth</b> — the popup shows how far the water is below or above the bank.
        Rainfall uses the Thai Meteorological Department's heavy-rain categories. Citizen reports are unverified; check the photo and time.
        Satellite flood extent (GISTDA) shows wide-area flooding over 1, 3, 7 or 30 days, but often misses short-lived street flooding in the city.
      </p>
    </section>

    <section class="intro card">
      <h2>Before you drive through flood water</h2>
      <ul class="muted small">
        <li>About 15 cm of water reaches the underside of most cars and can cause loss of control or stalling; about 30 cm of moving water can float many vehicles (US National Weather Service guidance).</li>
        <li>Check the sensors along your route and the trend arrow — if the water is still rising, wait. Avoid underpasses during heavy rain.</li>
        <li>If you must cross shallow, still water: low gear, slow and steady, do not stop or change gear midway, and keep your distance so you do not create a wave.</li>
        <li>If the engine stalls in water, <b>do not restart it</b> — water in the cylinders can destroy the engine. If water is rising or flowing, leave the car and get to higher ground.</li>
        <li>Never touch electrical equipment while standing in water. Report fallen power lines to 1130 (Bangkok, Nonthaburi, Samut Prakan) or 1129 (other provinces).</li>
      </ul>
    </section>

    <section class="intro card">
      <h2>Data sources and updates</h2>
      <p class="muted small">
        Data is collected every 10 minutes and served from our own cache, so heavy traffic here never adds load to government servers.
        Each source shows its own update time; a source older than 30 minutes is labelled as possibly out of date, and if an agency's website is down we keep showing the last good data with a warning.
        Sources: National Hydroinformatics Institute (HII / thaiwater.net), Bangkok Metropolitan Administration Drainage and Sewerage Department, Traffy Fondue (NECTEC × BMA), and GISTDA.
        Base map © OpenFreeMap, © OpenStreetMap contributors.
      </p>
      <p class="muted small">
        Detailed guides are in Thai: <NuxtLink to="/guide/how-to-read/">how to read the map</NuxtLink> ·
        <NuxtLink to="/guide/flood-safety/">flood preparedness</NuxtLink> · <NuxtLink to="/guide/driving/">driving in floods</NuxtLink>.
        <NuxtLink to="/about/">About</NuxtLink> · <NuxtLink to="/privacy/">Privacy</NuxtLink> · <NuxtLink to="/contact/">Contact</NuxtLink> (Thai pages).
      </p>
    </section>

    <p class="small"><NuxtLink to="/">ภาษาไทย (Thai version)</NuxtLink> · <NuxtLink to="/links/">Hotlines &amp; official links</NuxtLink></p>
  </div>
</template>

<style scoped>
.en { display: grid; gap: 10px; }
.en > * { min-width: 0; }
.intro h2 { font-size: 17px; margin: 0 0 6px; }
.intro p { margin: 0 0 6px; }
.intro ul { margin: 0; padding-left: 20px; display: grid; gap: 4px; }
.table-wrap { overflow-x: auto; margin: 0 0 8px; }
table { width: 100%; border-collapse: collapse; }
th, td { border: 1px solid var(--border); padding: 5px 8px; text-align: left; vertical-align: top; }
th { background: var(--chip); white-space: nowrap; }
.dot { width: 10px; height: 10px; vertical-align: middle; }
</style>
