/**
 * Image pipeline configuration (npm run images → scripts/process-images.mjs).
 *
 * Every photo is the company's own material from its existing website (docs/ASSET_PROVENANCE.md).
 * The old site's AI-looking illustrations and the Pixabay stock images are deliberately not used.
 */
export default {
  outDir: 'public/images',
  manifest: 'src/data/images.generated.json',
  /** Authentic, partly low-resolution photos: keep quality high. */
  quality: 84,
  images: {
    // Machine room with spiral ducts and an air handling unit (restored from the old site's colour-inverted version, exposure lifted).
    konehuone: { file: 'source-assets/original/website/konehuone-kanavisto-valoisa.jpg', widths: [480, 640, 800, 1040, 1280, 1600] },
    // Close-up of a steel duct casing.
    teraskanava: { file: 'source-assets/original/website/teraskanava-lahikuva.jpg', widths: [480, 800, 1200, 1600] },
    // Small worksite photos from the old site (original resolution only).
    'iv-moduulit': { file: 'source-assets/original/website/ilmanvaihtokone-moduulit.jpg', widths: [261] },
    'iv-konehuone': { file: 'source-assets/original/website/iv-konehuone-kanavat.jpg', widths: [400, 567] },
    'iv-asennus': { file: 'source-assets/original/website/iv-konehuone-asennusvaihe.jpg', widths: [300, 425] },
    kierresauma: { file: 'source-assets/original/website/kierresaumakanava-sisalta.jpg', widths: [360, 531] },
    // Portrait of the project manager (head-and-shoulders crop of the old site's photo).
    petri: { file: 'source-assets/original/website/petri-pitkanen.jpg', widths: [320, 560], crop: [202, 124, 820, 900] },
  },
}
