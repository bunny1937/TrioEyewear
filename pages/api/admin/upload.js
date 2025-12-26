import multer from "multer";
import cloudinary, { LIMITS, forecastUsage } from "../../../lib/cloudinary";

// Multer: memory only (NO disk, NO CloudinaryStorage)
const upload = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: LIMITS.MAX_FILE_SIZE_KB * 1024, // 350 KB hard cap
  },
  fileFilter: (req, file, cb) => {
    if (!file.mimetype.startsWith("image/")) {
      return cb(new Error("Only image files are allowed"));
    }
    cb(null, true);
  },
}).single("image");

export const config = {
  api: {
    bodyParser: false,
  },
};

// Helper to run multer as promise
function runMiddleware(req, res, fn) {
  return new Promise((resolve, reject) => {
    fn(req, res, (result) => {
      if (result instanceof Error) return reject(result);
      return resolve(result);
    });
  });
}

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ message: "Method not allowed" });
  }

  try {
    /** -----------------------------------------
     * 1️⃣ USAGE CHECK (BEFORE UPLOAD)
     * ----------------------------------------*/
    const usage = await cloudinary.api.usage();

    const stats = {
      bandwidthGB: usage.bandwidth.used / 1024 / 1024 / 1024,
      storageGB: usage.storage.used / 1024 / 1024 / 1024,
      transformations: usage.transformations.used,
    };

    const forecast = forecastUsage(stats, LIMITS.MAX_FILE_SIZE_KB);

    if (forecast.isBlocked) {
      return res.status(403).json({
        success: false,
        message:
          "Upload blocked: Cloudinary usage forecast exceeds 75% free-tier limit.",
        forecast,
      });
    }

    /** -----------------------------------------
     * 2️⃣ HANDLE FILE UPLOAD (MEMORY)
     * ----------------------------------------*/
    await runMiddleware(req, res, upload);

    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "No file uploaded",
      });
    }

    /** -----------------------------------------
     * 3️⃣ UPLOAD TO CLOUDINARY (STRICT)
     * ----------------------------------------*/
    const result = await new Promise((resolve, reject) => {
      cloudinary.uploader
        .upload_stream(
          {
            folder: "TrioEyewear_products",
            format: "webp",
            transformation: [
              {
                fetch_format: "auto",
                quality: "auto",
              },
            ], // EXACTLY 1 transformation
          },
          (error, result) => {
            if (error) return reject(error);
            resolve(result);
          }
        )
        .end(req.file.buffer);
    });

    return res.status(200).json({
      success: true,
      url: result.secure_url,
      bytes: result.bytes,
      public_id: result.public_id,
      forecastAfterUpload: forecast.projectedPercent,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
}
