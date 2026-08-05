// File: src/lib/uploadValidation.ts
const MAX_IMAGE_SIZE = 5 * 1024 * 1024; // 5MB
const MAX_DOC_SIZE = 10 * 1024 * 1024; // 10MB
const ALLOWED_IMAGE_TYPES = ['image/jpeg', 'image/png', 'image/webp'];
const ALLOWED_DOC_TYPES = ['application/pdf', 'image/jpeg', 'image/png'];

export function validateImageFile(file: File): string | null {
  if (!ALLOWED_IMAGE_TYPES.includes(file.type)) {
    return 'Please upload a JPG, PNG, or WEBP image.';
  }
  if (file.size > MAX_IMAGE_SIZE) {
    return 'Image must be smaller than 5MB.';
  }
  return null;
}

export function validateDocFile(file: File): string | null {
  if (!ALLOWED_DOC_TYPES.includes(file.type)) {
    return 'Please upload a PDF, JPG, or PNG file.';
  }
  if (file.size > MAX_DOC_SIZE) {
    return 'File must be smaller than 10MB.';
  }
  return null;
}