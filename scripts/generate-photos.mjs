// Generate brand photography via Gemini REST API.
// WHOOP 5.0 accurate product — precise form factor.
// Run: GEMINI_API_KEY=... node scripts/generate-photos.mjs

import { writeFileSync, mkdirSync } from 'node:fs'
import { resolve } from 'node:path'

const KEY = process.env.GEMINI_API_KEY
if (!KEY) { console.error('Missing GEMINI_API_KEY env var'); process.exit(1) }

const MODEL = 'gemini-2.5-flash-image'
const URL = `https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent`

// Precise WHOOP 5.0 product description — repeated in every prompt for consistency
const PRODUCT = `
PRODUCT (must be anatomically accurate):
- A WHOOP 5.0 fitness tracker: a slim rectangular sensor module approximately 35mm wide x 18mm tall x 8mm thick, with a brushed gunmetal or polished dark silver metallic clamshell bezel wrapping the top and bottom edges
- The module face is matte black or dark with NO screen, NO display, NO buttons, NO digital watch face
- The module sits IN-LINE with the strap (not on top of it) — the strap threads through two slots on the left and right sides of the module
- The strap is a tightly woven polyester fabric (not leather, not metal), about 22mm wide, with subtle visible weave texture
- The strap has a magnetic or slide closure, sitting flush against the wrist
- Overall profile: slim, low, integrated — much thinner than an Apple Watch, no bulky smartwatch body
- If a logo is visible on the module, it is a small understated mark, not a full brand name
`

const MOOD = 'Editorial product photography. Aesthetic: Aesop × Teenage Engineering × Cereal Magazine. Medium format look, Kodak Portra 400 grain, muted warm neutrals. Photorealistic, catalog quality. NO fake smartwatch, NO Apple Watch, NO Fitbit, NO screen, NO digital display, NO stock clichés.'

const PHOTOS = [
  {
    slug: 'hero-wrist',
    aspectRatio: '16:9',
    text: `Editorial lifestyle photograph of a man's athletic forearm wearing the fitness band described below.
${PRODUCT}
The strap is deep navy or charcoal woven polyester, worn snug on the forearm. Visible natural arm hair, warm Mediterranean skin tone, age 30s. The hand is relaxed, partially tucked into the pocket of charcoal ripstop technical shorts. He wears a teal-grey athletic t-shirt. Background is a soft teal-grey seamless studio backdrop with gentle shadow gradient. Natural soft directional light from upper left. Shallow depth of field, focus on the band and wrist. Crop: from mid-bicep to fingertips, diagonal composition. ${MOOD}`,
  },
  {
    slug: 'print-surfers',
    aspectRatio: '1:1',
    text: `Overhead flat-lay macro photograph of the fitness band described below, laid out straight on a warm bone cream paperboard surface.
${PRODUCT}
SPECIAL STRAP DESIGN: the woven strap is deep black with tiny hand-drawn white ink illustrations scattered across its length — small stylized silhouettes of surfers holding surfboards, some standing frontal, some in profile. The illustrations are minimal, loose, hand-sketched, like ink doodles. Scale: each surfer ~8mm tall. The metallic module is at the bottom-third of the frame with a tiny W-shape monogram visible on its face. Raking soft natural light from the right. Long soft shadows. ${MOOD}`,
  },
  {
    slug: 'print-flavor',
    aspectRatio: '3:4',
    text: `Studio close-up of the fitness band described below, laid on crumpled off-white raw linen fabric.
${PRODUCT}
SPECIAL STRAP DESIGN: the woven strap is bright optical white, with small hand-written black marker text that reads "not rich · my flavor is" in three short lines, written in a loose human cursive handwriting style (not typed, not a font). The text sits on the middle-third of the strap. The metallic module with its subtle W monogram is at the bottom of the frame. Portrait orientation. Soft morning window light. ${MOOD}`,
  },
  {
    slug: 'module-detail',
    aspectRatio: '1:1',
    text: `Extreme close-up macro photograph of the sensor module of the fitness band described below.
${PRODUCT}
Frame is filled by the module and the immediate strap attachment points. The module's brushed dark gunmetal clamshell bezel catches a single soft specular highlight. On the face, a small understated W-shape monogram is subtly visible. The strap emerging from both sides is the woven black textured material — weave texture crisp and sharp. Background is a warm cream paperboard surface, out of focus. Jewelry-catalog lighting — soft, precise, directional. ${MOOD}`,
  },
  {
    slug: 'lifestyle-interior',
    aspectRatio: '16:9',
    text: `Warm candid lifestyle photograph: a person's forearm resting on an oak wood desk in a sunlit minimal interior apartment. The wrist wears the fitness band described below, with a charcoal woven strap.
${PRODUCT}
On the desk: small cream ceramic espresso cup with saucer, a closed leather notebook, soft morning sun streaming through a linen curtain casting soft window-grid shadows. Person wears a cream cashmere sweater with sleeve pushed up naturally. Face not visible. Palette: warm oak wood, cream, charcoal, soft butter-yellow sunlight. Not staged — quiet domestic moment. ${MOOD}`,
  },
  {
    slug: 'packaging',
    aspectRatio: '4:3',
    text: `Premium product packaging photograph: a minimal rectangular cream-colored paperboard box about 15cm x 8cm x 3cm, with a single small gold foil W-shape monogram embossed on the lid. The box sits on a raw concrete surface. Beside it, a black woven strap of the fitness band is partially emerging from cream tissue paper, the metallic module visible.
${PRODUCT}
Soft overhead studio light with a single long diagonal shadow. Palette: cream box, charcoal strap, warm-grey concrete, gentle gold foil glint. Editorial catalog quality. ${MOOD}`,
  },
]

const outDir = '/Users/lucks/whoopstraps/public/brand-kit-photos'
mkdirSync(outDir, { recursive: true })

for (const p of PHOTOS) {
  process.stdout.write(`${p.slug} (${p.aspectRatio}) ... `)
  const body = {
    contents: [{ parts: [{ text: p.text }] }],
    generationConfig: {
      responseModalities: ['IMAGE'],
      imageConfig: { aspectRatio: p.aspectRatio },
    },
  }
  const res = await fetch(URL, {
    method: 'POST',
    headers: { 'x-goog-api-key': KEY, 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  })
  if (!res.ok) {
    console.log(`FAIL ${res.status}`)
    console.error(await res.text())
    continue
  }
  const json = await res.json()
  const parts = json?.candidates?.[0]?.content?.parts ?? []
  const img = parts.find(x => x.inlineData)
  if (!img) {
    console.log('NO IMAGE')
    console.error(JSON.stringify(json).slice(0, 500))
    continue
  }
  const buf = Buffer.from(img.inlineData.data, 'base64')
  const file = resolve(outDir, `${p.slug}.png`)
  writeFileSync(file, buf)
  console.log(`ok (${(buf.length / 1024).toFixed(0)} KB)`)
}

console.log(`\ndone -> ${outDir}`)
