import dbConnect from '../../lib/mongodb';
import Category from '../../models/Category';

export default async function handler(req, res) {
  const { method } = req;

  try {
    await dbConnect();
  } catch (error) {
    return res.status(200).json({ categories: [] });
  }

  switch (method) {
    case 'GET':
      try {
        const { parentCategory } = req.query;
        let query = { isActive: true };
        if (parentCategory) query.parentCategory = parentCategory;
        
        const categories = await Category.find(query).sort({ order: 1 });
        res.status(200).json({ categories });
      } catch (error) {
        res.status(200).json({ categories: [] });
      }
      break;

    case 'POST':
      try {
        const category = await Category.create(req.body);
        res.status(201).json({ success: true, category });
      } catch (error) {
        res.status(400).json({ success: false, error: error.message });
      }
      break;

    default:
      res.setHeader('Allow', ['GET', 'POST']);
      res.status(405).end(`Method ${method} Not Allowed`);
  }
}
