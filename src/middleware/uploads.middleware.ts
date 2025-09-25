import multer from "multer";
import path from "path";
import fs from "fs";

const imageUploadPath = path.join(__dirname, "../../uploads/images");
const videoUploadPath = path.join(__dirname, "../../uploads/videos");

if (!fs.existsSync(imageUploadPath)) fs.mkdirSync(imageUploadPath, { recursive: true });
if (!fs.existsSync(videoUploadPath)) fs.mkdirSync(videoUploadPath, { recursive: true });

const storage = multer.diskStorage({
  destination: (_, file, cb) => {
    if (file.mimetype.startsWith("image/")) {
      cb(null, imageUploadPath);
    } else if (file.mimetype.startsWith("video/")) {
      cb(null, videoUploadPath);
    } else {
      cb(new Error("Invalid file type"), ""); 
    }
  },
  filename: (_, file, cb) => {
    const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1e9);
    cb(null, uniqueSuffix + path.extname(file.originalname));
  },
});

export const upload = multer({
  storage,
  limits: {
    fileSize: 50 * 1024 * 1024, // 50MB max
  },
});
