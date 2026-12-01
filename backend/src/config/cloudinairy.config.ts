/* ************************************************************************** */
/*                                Dependencies                                */
/* ************************************************************************** */
import { registerAs } from '@nestjs/config';

/* -------------------------------------------------------------------------- */
/*                          Cloudinary Configuration                          */
/* -------------------------------------------------------------------------- */

const cloudinaryConfig = registerAs('cloudinary', () => {
  if (!process.env.CLOUDINARY_API_SECRET)
    throw new Error('CLOUDINARY_API_SECRET is missing');

  return {
    apiSecret: process.env.CLOUDINARY_API_SECRET,
  };
});

export default cloudinaryConfig;
