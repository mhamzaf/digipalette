import mongoose from 'mongoose';

const serviceSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },
    slug: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
    },
    description: {
      type: String,
      required: true,
    },
    shortDescription: {
      type: String,
      required: true,
      maxlength: 160,
    },
    icon: {
      type: String,
      required: true,
    },
    image: {
      url: String,
      publicId: String,
    },
    features: [
      {
        title: String,
        description: String,
      },
    ],
    pricing: {
      startingPrice: Number,
      currency: {
        type: String,
        default: 'USD',
      },
    },
    timeframe: {
      duration: Number,
      unit: {
        type: String,
        enum: ['days', 'weeks', 'months'],
      },
    },
    faqs: [
      {
        question: String,
        answer: String,
      },
    ],
    isActive: {
      type: Boolean,
      default: true,
    },
    order: {
      type: Number,
      default: 0,
    },
  },
  { timestamps: true }
);

serviceSchema.index({ slug: 1 });

export default mongoose.model('Service', serviceSchema);
