import { Course } from "../course.entity";

export type CreateCourseDto = {
  title: string;
  description: string;
  image?: string;
  coachId?: string;
};

export type updateCourseDto = Partial<
  Pick<Course, "description" | "title" | "image">
>;

export type courseResponsDto = Course;
