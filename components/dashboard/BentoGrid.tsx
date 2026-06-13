"use client";

import Sidebar from "@/components/Sidebar/Sidebar";
import HeroTile from "../tiles/HeroTile";
 import ActivityTile from "../tiles/ActivityTile";
 import CourseCard from "../tiles/CourseCard";

export default function BentoGrid({ courses }) {
  return (
    <div className="flex min-h-screen">
      <Sidebar />

      <section className="flex-1 p-6">
        <div className="grid grid-cols-12 gap-6">

          <HeroTile />

          {courses.map((course) => (
            <CourseCard
              key={course.id}
              course={course}
            />
          ))}

          <ActivityTile />

        </div>
      </section>
    </div>
  );
}