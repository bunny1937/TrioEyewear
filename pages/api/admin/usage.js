import cloudinary, { forecastUsage } from '../../../lib/cloudinary';

export default async function handler(req, res) {
  if (req.method !== 'GET') {
    return res.status(405).json({ message: 'Method not allowed' });
  }

  try {
    // Note: Cloudinary Admin API usage() returns data in 'credits'.
    // 1 credit = 1GB bandwidth OR 1GB storage OR 1000 transformations.
    // For free tier, total 25 credits.
    const result = await cloudinary.api.usage();
    
    // Transform to simplified MB/Count for our forecast engine
    const stats = {
      bandwidth: (result.bandwidth.used / 1024 / 1024), // Bytes to MB
      storage: (result.storage.used / 1024 / 1024), // Bytes to MB
      transformations: result.transformations.used,
    };

    const forecast = forecastUsage(stats);

    res.status(200).json({
      success: true,
      stats,
      forecast,
      raw: result
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
}
