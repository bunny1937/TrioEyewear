import dbConnect from './mongodb';
import Admin from '../models/Admin';

export async function verifyAdmin(req) {
  try {
    await dbConnect();
    
    const sessionToken = req.cookies.admin_session;
    if (!sessionToken) {
      return { isValid: false, message: 'No session found' };
    }

    const admin = await Admin.findOne({ 
      sessionToken, 
      isActive: true,
      sessionExpiry: { $gt: new Date() }
    });

    if (!admin) {
      return { isValid: false, message: 'Invalid or expired session' };
    }

    return { isValid: true, admin };
  } catch (error) {
    return { isValid: false, message: error.message };
  }
}
