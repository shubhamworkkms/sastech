const multer = require('multer');
const path = require('path');
const fs = require('fs');
const crypto = require('crypto');
const { cloudinary, isCloudinaryConfigured } = require('../config/cloudinary');

const UPLOAD_DIR = path.resolve(__dirname, '../uploads');
if (!fs.existsSync(UPLOAD_DIR)) {
  fs.mkdirSync(UPLOAD_DIR, { recursive: true });
}

const ALLOWED_MIME_TYPES = new Set([
  'image/jpeg',
  'image/jpg',
  'image/png',
  'image/webp',
  'image/gif',
  'image/svg+xml',
]);

const ALLOWED_EXTENSIONS = new Set(['.jpg', '.jpeg', '.png', '.webp', '.gif', '.svg']);

const storage = multer.memoryStorage();

const upload = multer({
  storage,
  limits: {
    fileSize: 5 * 1024 * 1024, // 5MB
    files: 6,
  },
  fileFilter: (req, file, cb) => {
    const ext = path.extname(file.originalname || '').toLowerCase();
    if (!ALLOWED_MIME_TYPES.has(file.mimetype) || !ALLOWED_EXTENSIONS.has(ext)) {
      return cb(new Error('Only image files (JPG, PNG, WEBP, GIF, SVG) up to 5MB are allowed.'));
    }
    return cb(null, true);
  },
});

async function persistUploadedImage(file, folder = 'sastechs') {
  if (!file) return null;

  if (isCloudinaryConfigured) {
    return new Promise((resolve, reject) => {
      const stream = cloudinary.uploader.upload_stream(
        {
          folder,
          resource_type: 'image',
        },
        (error, result) => {
          if (error) return reject(error);
          return resolve({
            url: result.secure_url,
            publicId: result.public_id,
          });
        }
      );
      stream.end(file.buffer);
    });
  }

  const ext = path.extname(file.originalname || '.png').toLowerCase();
  const safeExt = ALLOWED_EXTENSIONS.has(ext) ? ext : '.png';
  const filename = `${Date.now()}-${crypto.randomBytes(6).toString('hex')}${safeExt}`;
  const filepath = path.join(UPLOAD_DIR, filename);
  await fs.promises.writeFile(filepath, file.buffer);

  return {
    url: `/uploads/${filename}`,
    publicId: filename,
  };
}

async function deleteStoredImage(publicId) {
  if (!publicId) return;
  if (isCloudinaryConfigured && publicId.includes('/')) {
    try {
      await cloudinary.uploader.destroy(publicId);
    } catch {
      // Ignore deletion errors for missing remote assets
    }
    return;
  }
  const safeName = path.basename(publicId);
  const localPath = path.join(UPLOAD_DIR, safeName);
  if (fs.existsSync(localPath)) {
    try {
      await fs.promises.unlink(localPath);
    } catch {
      // Ignore cleanup errors
    }
  }
}

module.exports = {
  upload,
  persistUploadedImage,
  deleteStoredImage,
};
