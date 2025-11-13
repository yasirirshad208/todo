import multer from "multer";
import sharp from "sharp";
import path from "path";
import fs from "fs";

// 1️⃣ Configure storage (store temporarily in memory)
const storage = multer.memoryStorage(); // store file in memory buffer

// 2️⃣ File filter to allow images only
const imageFilter = (req, file, cb) => {
  if (file.mimetype.startsWith("image/")) {
    cb(null, true);
  } else {
    cb(new Error("Only image files are allowed!"), false);
  }
};

// 3️⃣ Initialize multer
const upload = multer({
  storage,
  fileFilter: imageFilter,
  limits: { fileSize: 5 * 1024 * 1024 }, // max 5MB
});

// 4️⃣ Middleware to convert uploaded image to WebP
const convertToWebp = async (req, res, next) => {
  if (!req.file) return next();

  try {
    // Ensure uploads/images folder exists
    const uploadPath = "uploads/images";
    if (!fs.existsSync(uploadPath)) fs.mkdirSync(uploadPath, { recursive: true });

    const filename = `${Date.now()}-${Math.round(Math.random() * 1e9)}.webp`;
    const filepath = path.join(uploadPath, filename);

  
    await sharp(req.file.buffer)
      .webp({ quality: 80 }) 
      .toFile(filepath);

    
    req.file.filename = filename;
    req.file.path = filepath;

    next();
  } catch (error) {
    next(error);
  }
};

export { upload, convertToWebp };
