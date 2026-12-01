/* ************************************************************************** */
/*                                Dependencies                                */
/* ************************************************************************** */
import { registerAs } from '@nestjs/config';

/* -------------------------------------------------------------------------- */
/*                          Cloudinary Configuration                          */
/* -------------------------------------------------------------------------- */

const cloudinaryConfig = registerAs('cloudinary', () => ({
  cloudName: process.env.CLOUDINARY_CLOUD_NAME,
  apiKey: process.env.CLOUDINARY_API_KEY,
  apiSecret: process.env.CLOUDINARY_API_SECRET,
}));

export default cloudinaryConfig;
