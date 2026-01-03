const path = require('path');
const multer = require('multer');

const storage = multer.diskStorage({
  destination(req, file, cb){
    cb(null, path.join(__dirname, '..', '..', '/public/images'));
  },
  filename(req, file, cb){
    cb(null, `${Date.now()}-${file.originalname}`);
  }  
})

const fileFilter = (req, file, cb) => {
  const allowedTypes = /jpeg|jpg|png/;
  const ext = allowedTypes.test(path.extname(file.originalname).toLowerCase());
  const mimeType = allowedTypes.test(file.mimetype);
 
  if (ext && mimeType) {
    cb(null, true);
  } else {
    cb(new Error('Недопустимый тип файла'), false);
  }
}

module.exports = multer({
  storage, 
  limits: { fileSize: 5 * 1024 * 1024 }, 
  fileFilter 
});