import sharp from 'sharp';

export async function convertToWebP(buffer, options = {}) {
  const {
    quality = 85,
    maxSizeKB = 350,
    resize = null
  } = options;

  try {
    let pipeline = sharp(buffer);

    // Resize if specified
    if (resize) {
      pipeline = pipeline.resize(resize.width, resize.height, {
        fit: 'inside',
        withoutEnlargement: true
      });
    }

    // Convert to WebP with initial quality
    let webpBuffer = await pipeline
      .webp({ quality })
      .toBuffer();

    let currentQuality = quality;
    const sizeKB = webpBuffer.length / 1024;

    // Keep reducing quality until size is under limit
    if (sizeKB > maxSizeKB && currentQuality > 50) {
      while (webpBuffer.length / 1024 > maxSizeKB && currentQuality > 50) {
        currentQuality -= 5;
        webpBuffer = await sharp(buffer)
          .resize(resize?.width, resize?.height, {
            fit: 'inside',
            withoutEnlargement: true
          })
          .webp({ quality: currentQuality })
          .toBuffer();
      }
    }

    const metadata = await sharp(webpBuffer).metadata();

    return {
      buffer: webpBuffer,
      sizeKB: (webpBuffer.length / 1024).toFixed(2),
      width: metadata.width,
      height: metadata.height,
      quality: currentQuality,
      format: 'webp'
    };
  } catch (error) {
    throw new Error(`Image processing failed: ${error.message}`);
  }
}

export async function getImageInfo(buffer) {
  return sharp(buffer).metadata();
}
