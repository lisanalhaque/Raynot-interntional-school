import mongoose from 'mongoose';

const newsItemSchema = new mongoose.Schema(
  {
    slug: { type: String, required: true, unique: true, trim: true, maxlength: 120 },
    title: { type: String, required: true, trim: true, maxlength: 160 },
    category: {
      type: String,
      required: true,
      enum: ['Academics', 'Events', 'Sports', 'Achievements', 'Circulars'],
    },
    publishedAt: { type: Date, required: true },
    summary: { type: String, required: true, trim: true, maxlength: 320 },
    content: { type: String, required: true, trim: true, maxlength: 2000 },
    featured: { type: Boolean, default: false },
  },
  { timestamps: true, strict: true }
);

export const NewsItem = mongoose.model('NewsItem', newsItemSchema);
