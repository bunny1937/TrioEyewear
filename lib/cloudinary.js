import { v2 as cloudinary } from 'cloudinary';

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
  secure: true,
});

// Governance Blueprint Constraints
export const LIMITS = {
  BANDWIDTH_MB: 18750, // 18.75 GB
  TRANSFORMATIONS: 18750,
  STORAGE_MB: 18750,
  MAX_FILE_SIZE_KB: 350,
  THRESHOLD: 0.75, // 75%
};

/**
 * Calculates projected usage based on current stats and expected upload
 * @param {Object} currentStats - Current Cloudinary usage stats
 * @param {Number} newImageSizeKB - Size of the image being uploaded
 * @param {Number} expectedViews - Expected views per month (default 1000)
 */
export const forecastUsage = (currentStats, newImageSizeKB = 0, expectedViews = 1000) => {
  const newSizeMB = newImageSizeKB / 1024;
  const projectedBandwidthMB = (currentStats.bandwidth || 0) + (newSizeMB * expectedViews);
  const projectedStorageMB = (currentStats.storage || 0) + newSizeMB;
  const projectedTransformations = (currentStats.transformations || 0) + 1;

  const bwPercent = (projectedBandwidthMB / LIMITS.BANDWIDTH_MB) * 100;
  const storagePercent = (projectedStorageMB / LIMITS.STORAGE_MB) * 100;
  const transPercent = (projectedTransformations / LIMITS.TRANSFORMATIONS) * 100;

  const maxPercent = Math.max(bwPercent, storagePercent, transPercent);

  return {
    bandwidth: bwPercent,
    storage: storagePercent,
    transformations: transPercent,
    maxPercent,
    isBlocked: maxPercent >= (LIMITS.THRESHOLD * 100),
  };
};

export default cloudinary;
