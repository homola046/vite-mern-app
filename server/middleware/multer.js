import multer from 'multer';
import fs from 'fs';

const MAX_IMAGE_SIZE_BYTES = 5 * 1024 * 1024; // 5 MB
const ALLOWED_IMAGE_TYPES = [
  'image/jpeg',      // .jpg, .jpeg
  'image/png',       // .png
  'image/webp',      // .webp (moderní webový formát)
  'image/avif',      // .avif (nejnovější úsporný formát)
  'image/gif',       // .gif (animace)
  'image/svg+xml',   // .svg (vektory - vymaž, pokud nechceš riziko XSS)
  'image/bmp',       // .bmp
  'image/tiff',      // .tiff, .tif
  'image/heic',      // .heic (fotky z iPhonu - Cloudinary je umí převést)
  'image/heif',      // .heif (fotky z iPhonu)
  'image/x-icon',    // .ico (ikony)
  'image/vnd.microsoft.icon' // .ico (alternativní MIME typ)
];

if (!fs.existsSync('./uploads')) {
  fs.mkdirSync('./uploads', { recursive: true });
}

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, './uploads');
  },
  filename: function (req, file, cb) {
    cb(null, Date.now() + '-' + file.originalname);
  }
});

const fileFilter = (req, file, cb) => {
  if (ALLOWED_IMAGE_TYPES.includes(file.mimetype)) {
    cb(null, true);
  } else {
    cb(new Error('Nepodporovany format. Povoleno jsou vsak vsechny formaty.'), false);
  }
};

export const upload = multer({
  storage,
  limits: {
    fileSize: MAX_IMAGE_SIZE_BYTES,
  },
  fileFilter,
});