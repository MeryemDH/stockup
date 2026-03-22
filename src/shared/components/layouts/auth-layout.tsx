/* -------------------------------------------------------------------------- */
/*                                Dependencies                                */
/* -------------------------------------------------------------------------- */

import { Outlet } from '@tanstack/react-router';
import { motion } from 'framer-motion';

/* -------------------------------------------------------------------------- */
/*                                 AuthLayout                                 */
/* -------------------------------------------------------------------------- */

export default function AuthLayout() {
 /* ******************************** RENDERING ******************************* */
  return (
    <div className="relative h-screen overflow-hidden flex flex-col">
      {/* Top-right indigo blob */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-[10%] -right-[8%] h-[560px] w-[560px] rounded-full opacity-[0.18]"
        style={{
          background: 'radial-gradient(circle, #4F46E5 0%, transparent 70%)',
          filter: 'blur(40px)'
        }}
      />
      {/* Bottom-left violet blob */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-[12%] -left-[10%] h-[500px] w-[500px] rounded-full opacity-[0.13]"
        style={{
          background: 'radial-gradient(circle, #7C3AED 0%, transparent 70%)',
          filter: 'blur(48px)'
        }}
      />

      {/* Content */}
      <div className="relative z-10 flex flex-1 flex-col items-center justify-center px-4 pb-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.35 }}
          className="w-full max-w-420 backdrop-blur-md"
        >
          <Outlet />
        </motion.div>
      </div>
    </div>
  );
}
