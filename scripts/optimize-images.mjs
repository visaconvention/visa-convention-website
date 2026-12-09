import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const root = process.cwd();

const serviceImages = [
  {
    src: 'public/assets/images/services/Study Abroad_ Your Global Future.png',
    outSlug: 'study-abroad',
    widths: [400, 640, 800],
  },
  {
    src: 'public/assets/images/services/MBBS & PhD Courses Abroad.png',
    outSlug: 'mbbs-phd',
    widths: [400, 640, 800],
  },
  {
    src: 'public/assets/images/services/Global Work Visa Opportunities.png',
    outSlug: 'work-visa',
    widths: [400, 640, 800],
  },
  {
    src: 'public/assets/images/services/Vibrant Tourist Visa Travel Poster.png',
    outSlug: 'tourist-visa',
    widths: [400, 640, 800],
  },
  {
    src: 'public/assets/images/services/Flight Booking and Dummy Tickets.png',
    outSlug: 'flight-booking',
    widths: [400, 640, 800],
  },
  {
    src: 'public/assets/images/services/Additional Visa Services Guide.png',
    outSlug: 'additional-services',
    widths: [400, 640, 800],
  },
];

const heroImages = [
  {
    src: 'public/assets/images/hero-visa-convention.jpg',
    outSlug: 'hero-visa-convention',
    widths: [480, 768, 1024],
  },
  {
    src: 'public/assets/images/flight-hero-aviation.jpg',
    outSlug: 'flight-hero-aviation',
    widths: [640, 960, 1280],
  },
  {
    src: 'public/assets/images/hero-landmarks.jpg',
    outSlug: 'hero-landmarks',
    widths: [640, 960, 1280],
  },
  {
    src: 'public/assets/images/phd-research.jpg',
    outSlug: 'phd-research',
    widths: [640, 960, 1280],
  },
];

async function generateVariants(items, outDirRel) {
  const outDir = path.join(root, outDirRel);
  fs.mkdirSync(outDir, { recursive: true });

  const results = [];
  for (const item of items) {
    const absSrc = path.join(root, item.src);
    if (!fs.existsSync(absSrc)) {
      throw new Error(`Missing source asset: ${absSrc}`);
    }
    const meta = await sharp(absSrc).metadata();
    const origBytes = fs.statSync(absSrc).size;
    const widthMap = {};

    for (const w of item.widths) {
      const targetWidth = meta.width && w > meta.width ? meta.width : w;
      const avifOut = path.join(outDir, `${item.outSlug}-${w}.avif`);
      const webpOut = path.join(outDir, `${item.outSlug}-${w}.webp`);

      const avifInfo = await sharp(absSrc)
        .resize({ width: targetWidth, withoutEnlargement: true })
        .avif({ quality: 55, effort: 5 })
        .toFile(avifOut);

      const webpInfo = await sharp(absSrc)
        .resize({ width: targetWidth, withoutEnlargement: true })
        .webp({ quality: 80, effort: 6 })
        .toFile(webpOut);

      widthMap[w] = {
        width: webpInfo.width,
        height: webpInfo.height,
        avifBytes: avifInfo.size,
        webpBytes: webpInfo.size,
      };
    }

    results.push({
      outSlug: item.outSlug,
      naturalWidth: meta.width,
      naturalHeight: meta.height,
      origBytes,
      variants: widthMap,
    });
  }
  return results;
}

const svcReport = await generateVariants(serviceImages, 'public/assets/images/services/opt');
console.log('=== HOMEPAGE SERVICE IMAGES GENERATED ===');
for (const r of svcReport) {
  const parts = Object.entries(r.variants).map(
    ([w, v]) => `${w}w[${(v.avifBytes / 1024).toFixed(1)}K avif / ${(v.webpBytes / 1024).toFixed(1)}K webp]`
  );
  console.log(`${r.outSlug} (${r.naturalWidth}x${r.naturalHeight}, orig ${(r.origBytes / 1024).toFixed(1)}K): ${parts.join(', ')}`);
}

const heroReport = await generateVariants(heroImages, 'public/assets/images/opt');
console.log('\n=== HERO IMAGES GENERATED ===');
for (const r of heroReport) {
  const parts = Object.entries(r.variants).map(
    ([w, v]) => `${w}w[${(v.avifBytes / 1024).toFixed(1)}K avif / ${(v.webpBytes / 1024).toFixed(1)}K webp]`
  );
  console.log(`${r.outSlug} (${r.naturalWidth}x${r.naturalHeight}, orig ${(r.origBytes / 1024).toFixed(1)}K): ${parts.join(', ')}`);
}
