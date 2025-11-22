import cloudinary from '../config/cloudinary.js';
import APIError from './errorHandler.js';

export const uploadToCloudinary = async (fileBuffer, fileName, folder = 'digipalette') => {
  return new Promise((resolve, reject) => {
    const uploadStream = cloudinary.uploader.upload_stream(
      {
        folder,
        resource_type: 'auto',
        public_id: fileName,
        overwrite: true,
      },
      (error, result) => {
        if (error) {
          reject(
            new APIError(500, 'Failed to upload image', {
              cloudinary: error.message,
            })
          );
        } else {
          resolve({
            url: result.secure_url,
            publicId: result.public_id,
          });
        }
      }
    );

    uploadStream.end(fileBuffer);
  });
};

export const deleteFromCloudinary = async (publicId) => {
  try {
    const result = await cloudinary.uploader.destroy(publicId);
    return result.result === 'ok';
  } catch (error) {
    console.error('❌ Cloudinary delete error:', error);
    return false;
  }
};

export const generateFileName = (originalName) => {
  const timestamp = Date.now();
  return `${timestamp}-${originalName.replace(/\s+/g, '-')}`;
};
