/* ************************************************************************** */
/*                                Dependencies                                */
/* ************************************************************************** */
import { registerAs } from '@nestjs/config';

/* -------------------------------------------------------------------------- */
/*                          Cloudinary Configuration                          */
/* -------------------------------------------------------------------------- */

const cloudinaryConfig = registerAs('cloudinary', () => ({
  apiSecret: process.env.CLOUDINARY_API_SECRET,
}));

export default cloudinaryConfig;
