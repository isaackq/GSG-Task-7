import { Course } from "../models/course/course.entity"; // تأكد من المسار الصحيح

export const courseSeed: Course[] = [
  {
    id: "1",
    title: "Introduction to TypeScript",
    description:
      "Learn the basics of TypeScript and how to integrate it with JavaScript projects.",
    image: "https://example.com/images/typescript-course.jpg",
    coachId: "2",
    createdAt: new Date(),
    updatedAt: new Date(),
  },
];
