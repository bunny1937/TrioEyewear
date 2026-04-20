import mongoose from 'mongoose';

const ProductSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },
  description: {
    type: String,
    required: true
  },
  price: {
    type: Number,
    required: true
  },
  originalPrice: {
    type: Number
  },
  product_img: {
    type: String,
    required: true
  },
  category: {
    type: String,
    required: true,
    enum: ['sunglasses'],
      default: 'sunglasses'

  },
  subcategory: {
    type: String,
    required: true
  },
  gender: {
    type: String,
    enum: ['men', 'women', 'unisex'],
    default: 'unisex'
  },
  frameShape: {
    type: String
  },
  frameMaterial: {
    type: String
  },
  frameColor: {
    type: String
  },
  lensColor: {
    type: String
  },
  lensType: {
    type: String
  },
  lensMaterial: {
    type: String
  },
  uvProtection: {
    type: String,
    default: 'UV400'
  },
  polarized: {
    type: Boolean,
    default: false
  },
  frameWidth: {
    type: Number
  },
  lensWidth: {
    type: Number
  },
  lensHeight: {
    type: Number
  },
  bridgeWidth: {
    type: Number
  },
  templeLength: {
    type: Number
  },
  weight: {
    type: Number
  },
  brand: {
    type: String
  },
  model: {
    type: String
  },
  sku: {
    type: String,
    unique: true,
    sparse: true
  },
  featured: {
    type: Boolean,
    default: false
  },
  isNew: {
    type: Boolean,
    default: false
  },
  inStock: {
    type: Boolean,
    default: true
  },
  stockQuantity: {
    type: Number,
    default: 10
  },
  tags: [{
    type: String
  }]
}, {
  timestamps: true,
  suppressReservedKeysWarning: true
});

// Only keep these indexes (removed duplicate sku index)
ProductSchema.index({ category: 1, subcategory: 1 });
ProductSchema.index({ featured: 1 });

export default mongoose.models.Product || mongoose.model('Product', ProductSchema);
