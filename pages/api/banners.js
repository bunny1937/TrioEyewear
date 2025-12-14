import dbConnect from '../../lib/mongodb';
import Banner from '../../models/Banner';

export default async function handler(req, res) {
  const { method } = req;

  try {
    await dbConnect();
  } catch (error) {
    return res.status(200).json({ banners: [] });
  }

  switch (method) {
    case 'GET':
      try {
        const { type } = req.query;
        let query = { isActive: true };
        if (type) query.type = type;
        
        const banners = await Banner.find(query).sort({ order: 1 });
        res.status(200).json({ banners });
      } catch (error) {
        res.status(200).json({ banners: [] });
      }
      break;

    case 'POST':
      try {
        const banner = await Banner.create(req.body);
        res.status(201).json({ success: true, banner });
      } catch (error) {
        res.status(400).json({ success: false, error: error.message });
      }
      break;

    default:
      res.setHeader('Allow', ['GET', 'POST']);
      res.status(405).end(`Method ${method} Not Allowed`);
  }
}
