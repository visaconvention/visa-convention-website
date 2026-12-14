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
    src: 'public/assets/images/hero-great-wall-water.png',
    outSlug: 'hero-great-wall-water',
    widths: [480, 820, 1440, 1961],
    avifQuality: 76,
    avifSubsampling: '4:4:4',
    webpQuality: 90,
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
  {
    src: 'public/assets/images/services/service-study-visa.jpg',
    outSlug: 'service-study-visa',
    widths: [400, 640, 800],
  },
  {
    src: 'public/assets/images/services/service-tourist-visa.jpg',
    outSlug: 'service-tourist-visa',
    widths: [400, 640, 800],
  },
  {
    src: 'public/assets/images/mbbs-education.jpg',
    outSlug: 'mbbs-education',
    widths: [400, 640, 800],
  },
  {
    src: 'public/assets/images/services/service-work-visa.jpg',
    outSlug: 'service-work-visa',
    widths: [400, 640, 800],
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
        .resize({ width: targetWidth, kernel: sharp.kernel.lanczos3, withoutEnlargement: true })
        .avif({
          quality: item.avifQuality ?? 55,
          effort: 5,
          chromaSubsampling: item.avifSubsampling ?? '4:2:0',
        })
        .toFile(avifOut);

      const webpInfo = await sharp(absSrc)
        .resize({ width: targetWidth, kernel: sharp.kernel.lanczos3, withoutEnlargement: true })
        .webp({
          quality: item.webpQuality ?? 80,
          effort: 6,
          smartSubsample: true,
        })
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

const logoMaster = path.join(root, 'public/assets/brand/visa-convention-logo-master.png');
if (fs.existsSync(logoMaster)) {
  const logoMeta = await sharp(logoMaster).metadata();
  const logoWidths = [360, 720, 1400];
  const logoParts = [];
  for (const w of logoWidths) {
    const webpOut = path.join(root, `public/assets/brand/visa-convention-logo-${w}.webp`);
    const pngOut = path.join(root, `public/assets/brand/visa-convention-logo-${w}.png`);
    const webpInfo = await sharp(logoMaster)
      .resize({ width: w, kernel: sharp.kernel.lanczos3, withoutEnlargement: true })
      .webp({ nearLossless: true, quality: 92, alphaQuality: 100, effort: 6 })
      .toFile(webpOut);
    const pngInfo = await sharp(logoMaster)
      .resize({ width: w, kernel: sharp.kernel.lanczos3, withoutEnlargement: true })
      .png({ compressionLevel: 9 })
      .toFile(pngOut);
    logoParts.push(`${w}w(${webpInfo.width}x${webpInfo.height})[${(webpInfo.size / 1024).toFixed(1)}K webp / ${(pngInfo.size / 1024).toFixed(1)}K png]`);
  }
  console.log(`\n=== LOGO VARIANTS GENERATED (${logoMeta.width}x${logoMeta.height} RGBA master) ===`);
  console.log(logoParts.join(', '));
}
