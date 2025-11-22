import Project from '../models/Project.js';
import APIError from '../utils/errorHandler.js';
import { asyncHandler } from '../utils/errorHandler.js';
import { getCache, setCache, deleteCache } from '../config/redis.js';

// Public: Get all projects
export const getAllProjects = asyncHandler(async (req, res) => {
  const { category, featured } = req.query;

  const cached = await getCache(`projects_${category || 'all'}_${featured || 'all'}`);
  if (cached) {
    return res.json({
      success: true,
      message: 'Projects retrieved from cache',
      data: cached,
    });
  }

  const query = { isActive: true };
  if (category) query.category = category;
  if (featured === 'true') query.featured = true;

  const projects = await Project.find(query).sort('order');

  const cacheKey = `projects_${category || 'all'}_${featured || 'all'}`;
  await setCache(cacheKey, projects, 3600);

  res.json({
    success: true,
    data: projects,
  });
});

// Public: Get project by slug
export const getProjectBySlug = asyncHandler(async (req, res) => {
  const { slug } = req.params;

  const project = await Project.findOne({ slug, isActive: true });

  if (!project) {
    throw new APIError(404, 'Project not found');
  }

  res.json({
    success: true,
    data: project,
  });
});

// Admin: Create project
export const createProject = asyncHandler(async (req, res) => {
  const projectData = req.validatedData;

  const existingProject = await Project.findOne({ slug: projectData.slug });
  if (existingProject) {
    throw new APIError(400, 'Project with this slug already exists');
  }

  const project = new Project(projectData);
  await project.save();

  // Invalidate cache
  await deleteCache('projects_all_all');
  await deleteCache(`projects_${projectData.category}_all`);

  res.status(201).json({
    success: true,
    message: 'Project created successfully',
    data: project,
  });
});

// Admin: Update project
export const updateProject = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const updateData = req.validatedData;

  const project = await Project.findByIdAndUpdate(id, updateData, {
    new: true,
    runValidators: true,
  });

  if (!project) {
    throw new APIError(404, 'Project not found');
  }

  // Invalidate cache
  await deleteCache('projects_all_all');
  await deleteCache(`projects_${project.category}_all`);

  res.json({
    success: true,
    message: 'Project updated successfully',
    data: project,
  });
});

// Admin: Delete project
export const deleteProject = asyncHandler(async (req, res) => {
  const { id } = req.params;

  const project = await Project.findByIdAndDelete(id);

  if (!project) {
    throw new APIError(404, 'Project not found');
  }

  // Invalidate cache
  await deleteCache('projects_all_all');
  await deleteCache(`projects_${project.category}_all`);

  res.json({
    success: true,
    message: 'Project deleted successfully',
  });
});

// Admin: Get categories
export const getProjectCategories = asyncHandler(async (req, res) => {
  const categories = await Project.distinct('category', { isActive: true });

  res.json({
    success: true,
    data: categories,
  });
});
