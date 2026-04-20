import dbConnect from '../../../lib/mongodb';
import Product from '../../../models/Product';
import { verifyAdmin } from '../../../lib/adminAuth';

export default async function handler(req, res) {
  const authResult = await verifyAdmin(req);
  if (!authResult.isValid) {
    return res.status(401).json({ 
      success: false, 
      message: 'Unauthorized' 
    });
  }

  await dbConnect();

  if (req.method === 'POST') {
    try {
      const product = await Product.create(req.body);
      res.status(201).json({ success: true, product });
    } catch (error) {
      res.status(400).json({ success: false, error: error.message });
    }
  } else {
    res.status(405).json({ message: 'Method not allowed' });
  }
}
