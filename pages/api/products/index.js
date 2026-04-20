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
    
    // Gender filter: include unisex for men/women, or only unisex if specified
    if (gender) {
      if (gender === 'men' || gender === 'women') {
        query.gender = { $in: [gender, 'unisex'] };
      } else if (gender === 'unisex') {
        query.gender = 'unisex';
      }
    }
    
    if (featured === 'true') query.featured = true;

    // DEBUG - Remove after testing
    console.log('🔍 Query params:', req.query);
    console.log('🔍 MongoDB query:', JSON.stringify(query));

    const limitNum = parseInt(limit) || 20;
    const pageNum = parseInt(page);
    const skip = (pageNum - 1) * limitNum;

    const products = await Product.find(query)
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limitNum);

    const total = await Product.countDocuments(query);

    // DEBUG
    console.log('🔍 Found products:', products.length);

    res.status(200).json({
      products,
      pagination: {
        total,
        page: pageNum,
        pages: Math.ceil(total / limitNum)
      }
    });
  } catch (error) {
    console.error('❌ Error:', error);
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
