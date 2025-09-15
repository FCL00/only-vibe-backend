import multer from 'multer';
import path from 'path';
import fs from 'fs';
import { v4 as uuid } from 'uuid';

function ensureDirExists(dir: string) {
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
}

const imageDir = path.join(__dirname, '../../uploads/images');
const videoDir = path.join(__dirname, '../../uploads/videos');
ensureDirExists(imageDir);
ensureDirExists(videoDir);

const storage = multer.diskStorage({
  destination: (_, file, cb) => {
    if (file.mimetype.startsWith('image/')) {
      cb(null, imageDir);
    } else if (file.mimetype.startsWith('video/')) {
      cb(null, videoDir);
    } else {
      cb(new Error('Invalid file type'), '');
    }
  },
  filename: (_, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + uuid().toString;
    cb(null, uniqueSuffix + path.extname(file.originalname));
  },
});

export const upload = multer({ storage, limits: { fileSize: 50 * 1024 * 1024 } }); // 50MB
