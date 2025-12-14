import dbConnect from '../../lib/mongodb';
import Product from '../../models/Product';
import Category from '../../models/Category';
import Banner from '../../models/Banner';

const sampleProducts = [
  { name: 'Classic Rectangle Pro', description: 'Timeless rectangular frames with modern comfort', price: 129, originalPrice: 179, category: 'power', subcategory: 'single-vision', gender: 'unisex', frameShape: 'rectangle', isNew: true, featured: true },
  { name: 'Modern Round Elite', description: 'Sleek round frames for the fashion-forward', price: 149, category: 'power', subcategory: 'single-vision', gender: 'women', frameShape: 'round', featured: true },
  { name: 'Executive Square', description: 'Bold square frames for professionals', price: 169, originalPrice: 199, category: 'power', subcategory: 'progressive', gender: 'men', frameShape: 'square', isNew: true },
  { name: 'Progressive Vision Plus', description: 'Advanced progressive lenses for all distances', price: 199, originalPrice: 249, category: 'power', subcategory: 'progressive', gender: 'unisex', featured: true },
  { name: 'Slim Oval Reader', description: 'Lightweight oval frames for comfortable reading', price: 99, category: 'power', subcategory: 'reading', gender: 'unisex', frameShape: 'oval' },
  { name: 'Bifocal Comfort', description: 'Premium bifocal lenses with seamless transition', price: 179, category: 'power', subcategory: 'bifocal', gender: 'men' },
  { name: 'Cat Eye Chic', description: 'Elegant cat eye frames for a bold statement', price: 159, category: 'power', subcategory: 'single-vision', gender: 'women', frameShape: 'cat-eye', isNew: true },
  { name: 'Titanium Flex', description: 'Ultra-light titanium frames', price: 219, category: 'power', subcategory: 'single-vision', gender: 'men', featured: true },
  { name: 'Aviator Gold Classic', description: 'Iconic aviator style with gold finish', price: 189, originalPrice: 239, category: 'sunglasses', subcategory: 'aviator', gender: 'men', frameShape: 'aviator', isNew: true, featured: true },
  { name: 'Wayfarer Midnight', description: 'Classic wayfarer in sleek black', price: 169, category: 'sunglasses', subcategory: 'wayfarer', gender: 'unisex', frameShape: 'wayfarer', featured: true },
  { name: 'Retro Round Sunset', description: 'Vintage-inspired round sunglasses', price: 149, category: 'sunglasses', subcategory: 'round', gender: 'women', frameShape: 'round', isNew: true },
  { name: 'Sport Shield Pro', description: 'Performance sunglasses for active lifestyles', price: 199, category: 'sunglasses', subcategory: 'shield', gender: 'men', frameShape: 'shield' },
  { name: 'Oversized Glamour', description: 'Statement oversized frames', price: 179, originalPrice: 219, category: 'sunglasses', subcategory: 'oversized', gender: 'women', frameShape: 'oversized', featured: true },
  { name: 'Rectangle Sport', description: 'Sporty rectangular sunglasses', price: 159, category: 'sunglasses', subcategory: 'rectangle', gender: 'men', frameShape: 'rectangle' },
  { name: 'Square Bold', description: 'Bold square frames with full UV protection', price: 169, category: 'sunglasses', subcategory: 'square', gender: 'unisex', frameShape: 'square', isNew: true },
  { name: 'Oval Elegance', description: 'Sophisticated oval sunglasses', price: 149, category: 'sunglasses', subcategory: 'oval', gender: 'women', frameShape: 'oval' },
];

const sampleCategories = [
  { name: 'Progressive', slug: 'progressive', parentCategory: 'power', order: 1 },
  { name: 'Single Vision', slug: 'single-vision', parentCategory: 'power', order: 2 },
  { name: 'Bifocal', slug: 'bifocal', parentCategory: 'power', order: 3 },
  { name: 'Reading', slug: 'reading', parentCategory: 'power', order: 4 },
  { name: 'Aviator', slug: 'aviator', parentCategory: 'sunglasses', order: 1 },
  { name: 'Wayfarer', slug: 'wayfarer', parentCategory: 'sunglasses', order: 2 },
  { name: 'Round', slug: 'round', parentCategory: 'sunglasses', order: 3 },
  { name: 'Rectangle', slug: 'rectangle', parentCategory: 'sunglasses', order: 4 },
  { name: 'Square', slug: 'square', parentCategory: 'sunglasses', order: 5 },
  { name: 'Oval', slug: 'oval', parentCategory: 'sunglasses', order: 6 },
];

const sampleBanners = [
  { title: 'Summer Collection 2024', subtitle: 'New Arrivals', description: 'Fresh styles for the sunny days ahead', ctaText: 'Explore Now', ctaLink: '/products', type: 'hero', order: 1 },
  { title: 'Buy 1 Get 1 Free', subtitle: 'Limited Offer', description: 'On selected frames', ctaText: 'Shop Deal', ctaLink: '/products?offer=bogo', type: 'promo', order: 2 },
  { title: 'Designer Brands', subtitle: 'Premium', description: 'Ray-Ban, Oakley & more', ctaText: 'View Brands', ctaLink: '/products?premium=true', type: 'promo', order: 3 },
];

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ message: 'Method not allowed' });
  }

  try {
    await dbConnect();

    await Product.deleteMany({});
    await Category.deleteMany({});
    await Banner.deleteMany({});

    const products = await Product.insertMany(sampleProducts.map(p => ({
      ...p,
      image: '',
      inStock: true,
      stockQuantity: Math.floor(Math.random() * 50) + 10
    })));

    const categories = await Category.insertMany(sampleCategories);
    const banners = await Banner.insertMany(sampleBanners);

    res.status(200).json({
      success: true,
      message: 'Database seeded successfully',
      data: {
        products: products.length,
        categories: categories.length,
        banners: banners.length
      }
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
}
