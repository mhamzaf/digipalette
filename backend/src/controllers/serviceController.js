import Service from '../models/Service.js';
import APIError from '../utils/errorHandler.js';
import { asyncHandler } from '../utils/errorHandler.js';
import { getCache, setCache, deleteCache } from '../config/redis.js';

// Public: Get all services
export const getAllServices = asyncHandler(async (req, res) => {
  // Try cache first
  const cached = await getCache('all_services');
  if (cached) {
    return res.json({
      success: true,
      message: 'Services retrieved from cache',
      data: cached,
    });
  }

  const services = await Service.find({ isActive: true }).sort('order');

  // Cache for 1 hour
  await setCache('all_services', services, 3600);

  res.json({
    success: true,
    data: services,
  });
});

// Public: Get single service by slug
export const getServiceBySlug = asyncHandler(async (req, res) => {
  const { slug } = req.params;

  const service = await Service.findOne({ slug, isActive: true });

  if (!service) {
    throw new APIError(404, 'Service not found');
  }

  res.json({
    success: true,
    data: service,
  });
});

// Admin: Create service
export const createService = asyncHandler(async (req, res) => {
  const { title, slug, description, shortDescription, icon, features, pricing, timeframe, faqs } = req.validatedData;

  const existingService = await Service.findOne({ slug });
  if (existingService) {
    throw new APIError(400, 'Service with this slug already exists');
  }

  const service = new Service({
    title,
    slug,
    description,
    shortDescription,
    icon,
    features,
    pricing,
    timeframe,
    faqs,
  });

  await service.save();

  // Invalidate cache
  await deleteCache('all_services');

  res.status(201).json({
    success: true,
    message: 'Service created successfully',
    data: service,
  });
});

// Admin: Update service
export const updateService = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const updateData = req.validatedData;

  const service = await Service.findByIdAndUpdate(id, updateData, {
    new: true,
    runValidators: true,
  });

  if (!service) {
    throw new APIError(404, 'Service not found');
  }

  // Invalidate cache
  await deleteCache('all_services');

  res.json({
    success: true,
    message: 'Service updated successfully',
    data: service,
  });
});

// Admin: Delete service
export const deleteService = asyncHandler(async (req, res) => {
  const { id } = req.params;

  const service = await Service.findByIdAndDelete(id);

  if (!service) {
    throw new APIError(404, 'Service not found');
  }

  // Invalidate cache
  await deleteCache('all_services');

  res.json({
    success: true,
    message: 'Service deleted successfully',
  });
});

// Admin: Bulk update order
export const updateServiceOrder = asyncHandler(async (req, res) => {
  const { services } = req.body;

  const updatePromises = services.map((service) =>
    Service.findByIdAndUpdate(service.id, { order: service.order })
  );

  await Promise.all(updatePromises);

  // Invalidate cache
  await deleteCache('all_services');

  res.json({
    success: true,
    message: 'Service order updated successfully',
  });
});
