import multer from 'multer';

const diskStorage = multer.diskStorage({
    destination: 'file-uploads/folder-name',   // make sure the folder-name must be existes
    filename: (req, file, next) => {
        const uniqueName = `${Date.now()}.${file.originalname}`;
        next(null, uniqueName);
    }
});


export const fileUpload = multer({
    diskStorage,
    limits: { fileSize: 2 * 1024 * 1024 } // will create 2MB, matches frontend
})