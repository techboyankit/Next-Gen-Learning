"use client";

import { motion } from "framer-motion";

export default function CourseCard({ course }) {
  return (
    <motion.article
      whileHover={{
        scale: 1.02,
      }}
      transition={{
        type: "spring",
        stiffness: 300,
        damping: 20,
      }}
      className="
      col-span-12
      md:col-span-6
      lg:col-span-4
      rounded-3xl
      bg-zinc-900
      p-6
      "
    >
      <h3 className="font-semibold">
        {course.title}
      </h3>

      <div className="mt-6 h-2 bg-zinc-800 rounded-full">
        <motion.div
          initial={{
            width: 0,
          }}
          animate={{
            width: `${course.progress}%`,
          }}
          transition={{
            duration: 1,
          }}
          className="
          h-full
          rounded-full
          bg-gradient-to-r
          from-cyan-500
          to-purple-500
          "
        />
      </div>

      <p className="mt-3 text-sm text-zinc-400">
        {course.progress}% Complete
      </p>
    </motion.article>
  );
}