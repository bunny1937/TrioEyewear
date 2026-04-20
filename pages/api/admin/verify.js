import { verifyAdmin } from '../../../lib/adminAuth';

export default async function handler(req, res) {
  if (req.method !== 'GET') {
    return res.status(405).json({ message: 'Method not allowed' });
  }

  const authResult = await verifyAdmin(req);
  
  if (authResult.isValid) {
    res.status(200).json({ 
      success: true, 
      admin: {
        email: authResult.admin.email,
        role: authResult.admin.role
      }
    });
  } else {
    res.status(401).json({ 
      success: false, 
      message: authResult.message 
    });
  }
}
