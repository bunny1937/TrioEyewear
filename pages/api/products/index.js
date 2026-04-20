import dbConnect from '../../../lib/mongodb';
import Product from '../../../models/Product';

export default async function handler(req, res) {
  const { method } = req;

  try {
    await dbConnect(); // 👈 no try-catch here

    switch (method) {
      case 'GET': {
        const { category, subcategory, gender, featured, limit, page = 1 } = req.query;

        let query = {};

        if (category) query.category = category;
        if (subcategory) query.subcategory = { $regex: subcategory, $options: 'i' };

        if (gender) {
          if (gender === 'men' || gender === 'women') {
            query.gender = { $in: [gender, 'unisex'] };
          } else if (gender === 'unisex') {
            query.gender = 'unisex';
          }
        }

        if (featured === 'true') query.featured = true;

        console.log('🔍 Query:', query);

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

        break;
      }

      case 'POST': {
        const product = await Product.create(req.body);

        res.status(201).json({
          success: true,
          product
        });

        break;
      }

      default:
        res.setHeader('Allow', ['GET', 'POST']);
        res.status(405).end(`Method ${method} Not Allowed`);
    }

  } catch (error) {
    console.error('❌ API ERROR:', error);

    // 👇 REAL error, not fake empty data
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
}