import mongoose from 'mongoose';

const BannerSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true
  },
  subtitle: {
    type: String
  },
  description: {
    type: String
  },
  image: {
    type: String
  },
  ctaText: {
    type: String,
    default: 'Shop Now'
  },
  ctaLink: {
    type: String,
    default: '/products'
  },
  backgroundColor: {
    type: String
  },
  textColor: {
    type: String
  },
  isActive: {
    type: Boolean,
    default: true
  },
  order: {
    type: Number,
    default: 0
  },
  type: {
    type: String,
    enum: ['hero', 'promo', 'feature'],
    default: 'promo'
  }
}, {
  timestamps: true
});

export default mongoose.models.Banner || mongoose.model('Banner', BannerSchema);
