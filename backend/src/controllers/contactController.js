import Contact from '../models/Contact.js';
import APIError from '../utils/errorHandler.js';
import { asyncHandler } from '../utils/errorHandler.js';
import { sendContactNotification, sendWelcomeEmail } from '../utils/emailService.js';

// Public: Submit contact form
export const submitContactForm = asyncHandler(async (req, res) => {
  const contactData = req.validatedData;

  // Create contact
  const contact = new Contact(contactData);
  await contact.save();

  // Send emails
  await sendContactNotification(contactData);
  await sendWelcomeEmail(contactData.email, contactData.name);

  res.status(201).json({
    success: true,
    message: 'Your message has been sent successfully. We will get back to you soon!',
    data: {
      id: contact._id,
    },
  });
});

// Admin: Get all contacts
export const getAllContacts = asyncHandler(async (req, res) => {
  const { status, search, page = 1, limit = 20 } = req.query;

  const query = {};
  if (status) query.status = status;
  if (search) {
    query.$or = [
      { name: { $regex: search, $options: 'i' } },
      { email: { $regex: search, $options: 'i' } },
      { message: { $regex: search, $options: 'i' } },
    ];
  }

  const skip = (page - 1) * limit;
  const contacts = await Contact.find(query)
    .sort('-createdAt')
    .skip(skip)
    .limit(parseInt(limit))
    .populate('assignedTo', 'name email');

  const total = await Contact.countDocuments(query);

  res.json({
    success: true,
    data: {
      contacts,
      pagination: {
        page: parseInt(page),
        limit: parseInt(limit),
        total,
        pages: Math.ceil(total / limit),
      },
    },
  });
});

// Admin: Get single contact
export const getContact = asyncHandler(async (req, res) => {
  const { id } = req.params;

  const contact = await Contact.findByIdAndUpdate(
    id,
    { status: 'read', readAt: new Date() },
    { new: true }
  ).populate('assignedTo', 'name email');

  if (!contact) {
    throw new APIError(404, 'Contact not found');
  }

  res.json({
    success: true,
    data: contact,
  });
});

// Admin: Update contact status
export const updateContactStatus = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const { status, notes, assignedTo } = req.body;

  const contact = await Contact.findByIdAndUpdate(
    id,
    {
      status,
      notes,
      assignedTo: assignedTo || undefined,
    },
    { new: true }
  ).populate('assignedTo', 'name email');

  if (!contact) {
    throw new APIError(404, 'Contact not found');
  }

  res.json({
    success: true,
    message: 'Contact updated successfully',
    data: contact,
  });
});

// Admin: Delete contact
export const deleteContact = asyncHandler(async (req, res) => {
  const { id } = req.params;

  const contact = await Contact.findByIdAndDelete(id);

  if (!contact) {
    throw new APIError(404, 'Contact not found');
  }

  res.json({
    success: true,
    message: 'Contact deleted successfully',
  });
});

// Admin: Get contact statistics
export const getContactStats = asyncHandler(async (req, res) => {
  const total = await Contact.countDocuments();
  const newCount = await Contact.countDocuments({ status: 'new' });
  const readCount = await Contact.countDocuments({ status: 'read' });
  const repliedCount = await Contact.countDocuments({ status: 'replied' });
  const archivedCount = await Contact.countDocuments({ status: 'archived' });

  res.json({
    success: true,
    data: {
      total,
      new: newCount,
      read: readCount,
      replied: repliedCount,
      archived: archivedCount,
    },
  });
});

// Admin: Archive multiple contacts
export const archiveContacts = asyncHandler(async (req, res) => {
  const { ids } = req.body;

  if (!Array.isArray(ids) || ids.length === 0) {
    throw new APIError(400, 'No contact IDs provided');
  }

  await Contact.updateMany(
    { _id: { $in: ids } },
    { status: 'archived' }
  );

  res.json({
    success: true,
    message: 'Contacts archived successfully',
  });
});
