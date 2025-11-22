import mongoose from 'mongoose';

const projectSchema = new mongoose.Schema(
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
    category: {
      type: String,
      required: true,
    },
    images: [
      {
        url: String,
        publicId: String,
        isFeature: Boolean,
      },
    ],
    technologies: [String],
    client: {
      name: String,
      industry: String,
    },
    results: [
      {
        metric: String,
        value: String,
      },
    ],
    links: {
      website: String,
      github: String,
      demo: String,
    },
    featured: {
      type: Boolean,
      default: false,
    },
    year: Number,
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

projectSchema.index({ slug: 1 });
projectSchema.index({ category: 1 });

export default mongoose.model('Project', projectSchema);
