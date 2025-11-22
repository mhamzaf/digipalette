import Blog from '../models/Blog.js';
import APIError from '../utils/errorHandler.js';
import { asyncHandler } from '../utils/errorHandler.js';
import { getCache, setCache, deleteCache } from '../config/redis.js';

// Public: Get all blog posts
export const getAllBlogPosts = asyncHandler(async (req, res) => {
  const { category, tags, featured, page = 1, limit = 10 } = req.query;

  const cacheKey = `blog_${category || 'all'}_${featured || 'all'}_page${page}`;
  const cached = await getCache(cacheKey);
  if (cached) {
    return res.json({
      success: true,
      message: 'Blog posts retrieved from cache',
      data: cached,
    });
  }

  const query = { published: true };
  if (category) query.category = category;
  if (featured === 'true') query.featured = true;
  if (tags) query.tags = { $in: tags.split(',') };

  const skip = (page - 1) * limit;
  const posts = await Blog.find(query)
    .sort('-publishedAt')
    .skip(skip)
    .limit(parseInt(limit));

  const total = await Blog.countDocuments(query);

  const data = {
    posts,
    pagination: {
      page: parseInt(page),
      limit: parseInt(limit),
      total,
      pages: Math.ceil(total / limit),
    },
  };

  await setCache(cacheKey, data, 1800); // 30 min cache

  res.json({
    success: true,
    data,
  });
});

// Public: Get single blog post
export const getBlogPostBySlug = asyncHandler(async (req, res) => {
  const { slug } = req.params;

  const post = await Blog.findOneAndUpdate(
    { slug, published: true },
    { $inc: { views: 1 } },
    { new: true }
  );

  if (!post) {
    throw new APIError(404, 'Blog post not found');
  }

  // Invalidate blog cache
  await deleteCache(`blog_all_all_page1`);

  res.json({
    success: true,
    data: post,
  });
});

// Admin: Create blog post
export const createBlogPost = asyncHandler(async (req, res) => {
  const blogData = req.validatedData;

  const existingPost = await Blog.findOne({ slug: blogData.slug });
  if (existingPost) {
    throw new APIError(400, 'Blog post with this slug already exists');
  }

  const post = new Blog({
    ...blogData,
    publishedAt: blogData.published ? new Date() : null,
  });

  await post.save();

  // Invalidate cache
  await deleteCache(`blog_all_all_page1`);

  res.status(201).json({
    success: true,
    message: 'Blog post created successfully',
    data: post,
  });
});

// Admin: Update blog post
export const updateBlogPost = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const updateData = req.validatedData;

  if (updateData.published && !updateData.publishedAt) {
    updateData.publishedAt = new Date();
  }

  const post = await Blog.findByIdAndUpdate(id, updateData, {
    new: true,
    runValidators: true,
  });

  if (!post) {
    throw new APIError(404, 'Blog post not found');
  }

  // Invalidate cache
  await deleteCache(`blog_all_all_page1`);

  res.json({
    success: true,
    message: 'Blog post updated successfully',
    data: post,
  });
});

// Admin: Delete blog post
export const deleteBlogPost = asyncHandler(async (req, res) => {
  const { id } = req.params;

  const post = await Blog.findByIdAndDelete(id);

  if (!post) {
    throw new APIError(404, 'Blog post not found');
  }

  // Invalidate cache
  await deleteCache(`blog_all_all_page1`);

  res.json({
    success: true,
    message: 'Blog post deleted successfully',
  });
});

// Admin: Get categories
export const getBlogCategories = asyncHandler(async (req, res) => {
  const categories = await Blog.distinct('category', { published: true });

  res.json({
    success: true,
    data: categories,
  });
});

// Admin: Get all tags
export const getAllBlogTags = asyncHandler(async (req, res) => {
  const tags = await Blog.distinct('tags', { published: true });

  res.json({
    success: true,
    data: tags,
  });
});
