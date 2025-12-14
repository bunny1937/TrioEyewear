import dbConnect from '../../../lib/mongodb';
import Product from '../../../models/Product';

export default async function handler(req, res) {
  const { method } = req;

  try {
    await dbConnect();
  } catch (error) {
    return res.status(200).json({ products: [], message: 'Database not connected' });
  }

  switch (method) {
    case 'GET':
      try {
        const { category, subcategory, gender, featured, limit, page = 1 } = req.query;
        
        let query = {};
        
        if (category) query.category = category;
        if (subcategory) query.subcategory = { $regex: subcategory, $options: 'i' };
        if (gender) query.gender = gender;
        if (featured === 'true') query.featured = true;

        const limitNum = parseInt(limit) || 20;
        const pageNum = parseInt(page);
        const skip = (pageNum - 1) * limitNum;

        const products = await Product.find(query)
          .sort({ createdAt: -1 })
          .skip(skip)
          .limit(limitNum);

        const total = await Product.countDocuments(query);

        res.status(200).json({
          products,
          pagination: {
            total,
            page: pageNum,
            pages: Math.ceil(total / limitNum)
          }
        });
      } catch (error) {
        res.status(200).json({ products: [], error: error.message });
      }
      break;

    case 'POST':
      try {
        const product = await Product.create(req.body);
        res.status(201).json({ success: true, product });
      } catch (error) {
        res.status(400).json({ success: false, error: error.message });
      }
      break;

    default:
      res.setHeader('Allow', ['GET', 'POST']);
      res.status(405).end(`Method ${method} Not Allowed`);
  }
}
