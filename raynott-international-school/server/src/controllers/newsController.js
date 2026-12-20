import { NewsItem } from '../models/NewsItem.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { sendSuccess } from '../utils/apiResponse.js';

const ALLOWED_CATEGORIES = new Set(['Academics', 'Events', 'Sports', 'Achievements', 'Circulars']);

export const getNews = asyncHandler(async (req, res) => {
  const category = typeof req.query.category === 'string' ? req.query.category.trim() : '';
  const filter = category && ALLOWED_CATEGORIES.has(category) ? { category } : {};
  const items = await NewsItem.find(filter)
    .select('slug title category publishedAt summary content featured -_id')
    .sort({ publishedAt: -1 })
    .limit(30)
    .lean();

  return sendSuccess(res, 200, 'News items retrieved', items);
});
