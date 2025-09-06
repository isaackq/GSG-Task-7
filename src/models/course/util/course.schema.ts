import z, { ZodType } from "zod";
import { CreateCourseDto, updateCourseDto } from "../types/course.dto";
import { Course } from "../course.entity";

export const courseSchema = z.object({
  id: z.string(),
  title: z.string().min(3, "Title must be at least 3 characters"),
  description: z.string().min(10, "Description must be at least 10 characters"),
  image: z.string().url("Image must be a valid URL").optional(),
  coachId: z.string(),
  createdAt: z.date(),
  updatedAt: z.date(),
}) satisfies ZodType<Course>;

export const createCourseSchema = courseSchema.pick({
  title: true,
  description: true,
  image: true,
  coachId: true,
}) satisfies ZodType<CreateCourseDto>;

export const updateCourseSchema = courseSchema.partial({
  title: true,
  description: true,
  image: true,
}) satisfies ZodType<updateCourseDto>;
