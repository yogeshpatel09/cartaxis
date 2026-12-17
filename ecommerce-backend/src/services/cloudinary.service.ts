
import { Readable } from 'node:stream';
import cloudinary from '../config/cloudinary.js';

const uploadToCloudinary = (
    buffer: Buffer,
    folder: string
): Promise<{ url: string; public_id: string }> => {
    return new Promise((resolve, reject) => {
        const stream = cloudinary.uploader.upload_stream(
            { folder },
            (error, result) => {
                if (error) {
                    return reject(error);
                }

                if (!result) {
                    return reject(new Error('Image upload failed'));
                }

                resolve({
                    url: result.secure_url,
                    public_id: result.public_id
                });
            }
        );

        Readable.from(buffer).pipe(stream);
    });
};

export default uploadToCloudinary;
