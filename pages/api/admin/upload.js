import multer from 'multer';
import cloudinary, { LIMITS, forecastUsage } from '../../../lib/cloudinary';
import { convertToWebP } from '../../../lib/imageProcessor';
import { verifyAdmin } from '../../../lib/adminAuth';

const upload = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: 10 * 1024 * 1024  // 10MB max for initial upload
  },
  fileFilter: (req, file, cb) => {
    if (!file.mimetype.startsWith('image/')) {
      return cb(new Error('Only image files allowed'));
    }
    cb(null, true);
  }
}).fields([
  { name: 'image', maxCount: 1 },
  { name: 'category', maxCount: 1 },
  { name: 'subcategory', maxCount: 1 }
]);

export const config = {
  api: {
    bodyParser: false
  }
};

function runMiddleware(req, res, fn) {
  return new Promise((resolve, reject) => {
    fn(req, res, (result) => {
      if (result instanceof Error) return reject(result);
      return resolve(result);
    });
  });
}

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ message: 'Method not allowed' });
  }

  try {
    const authResult = await verifyAdmin(req);
    if (!authResult.isValid) {
      return res.status(401).json({ 
        success: false, 
        message: 'Unauthorized' 
      });
    }

    const usage = await cloudinary.api.usage();
    const stats = {
      bandwidth: usage.bandwidth.used / 1024 / 1024,
      storage: usage.storage.used / 1024 / 1024,
      transformations: usage.transformations.used
    };

    const forecast = forecastUsage(stats, LIMITS.MAX_FILE_SIZE_KB);
    if (forecast.isBlocked) {
      return res.status(403).json({
        success: false,
        message: 'Upload blocked: Cloudinary usage exceeds 75% limit',
        forecast
      });
    }

    await runMiddleware(req, res, upload);

    if (!req.files || !req.files.image || !req.files.image[0]) {
      return res.status(400).json({
        success: false,
        message: 'No file uploaded'
      });
    }

    const file = req.files.image[0];
    const category = req.body?.category || 'uncategorized';
    const subcategory = req.body?.subcategory || 'general';

    // ✅ CONVERT TO WEBP AND COMPRESS
    const processedImage = await convertToWebP(file.buffer, {
      quality: 85,
      maxSizeKB: LIMITS.MAX_FILE_SIZE_KB,
      resize: null
    });

    if (parseFloat(processedImage.sizeKB) > LIMITS.MAX_FILE_SIZE_KB) {
      return res.status(400).json({
        success: false,
        message: `Image size ${processedImage.sizeKB}KB exceeds ${LIMITS.MAX_FILE_SIZE_KB}KB limit after compression`,
        imageInfo: processedImage
      });
    }

    // Dynamic folder path based on category/subcategory
    const folderPath = `TrioEyewear_products/${category}/${subcategory}`;

    const result = await new Promise((resolve, reject) => {
      cloudinary.uploader
        .upload_stream(
          {
            folder: folderPath,
            format: 'webp',
            transformation: [
              {
                fetch_format: 'auto',
                quality: 'auto'
              }
            ]
          },
          (error, result) => {
            if (error) return reject(error);
            resolve(result);
          }
        )
        .end(processedImage.buffer);
    });

    return res.status(200).json({
      success: true,
      url: result.secure_url,
      imageInfo: {
        sizeKB: processedImage.sizeKB,
        width: processedImage.width,
        height: processedImage.height,
        format: 'webp'
      },
      cloudinary: {
        public_id: result.public_id,
        bytes: result.bytes,
        folder: folderPath
      }
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message
    });
  }
}
