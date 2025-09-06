import { CustomError } from "../../utils/exeption";
import { HttpErrorStatus } from "../../utils/util.types";
import { Course } from "./course.entity";
import { courseRepository, CourseRepository } from "./course.repository";
import { CreateCourseDto, updateCourseDto } from "./types/course.dto";

export class CourseService {
  constructor(
    private readonly courseRepo: CourseRepository = courseRepository
  ) {}

  async create(createCourseDto: CreateCourseDto) {
    const { title, description, image, coachId } = createCourseDto;
    const course: Omit<Course, "id"> = {
      title,
      description,
      image,
      coachId: coachId!,
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    return this.courseRepo.create(course);
  }

  async getAll(): Promise<Course[]> {
    return await this.courseRepo.getAll();
  }

  async getOne(id: string): Promise<Course | null> {
    const course = await this.courseRepo.getOne(id);
    if (!course) {
      return null;
    }
    return course;
  }

  async updateCourse(id: string, payload: updateCourseDto) {
    const course = await this.getOne(id);
    if (!course) {
      throw new CustomError(
        "course not found",
        "COURSE",
        HttpErrorStatus.NotFound
      );
    }
    if (payload.title) course.title = payload.title;
    if (payload.description) course.description = payload.description;
    if (payload.image) course.image = payload.image;

    return this.courseRepo.update(course);
  }

  async delete(id: string) {
    const course = await this.getOne(id);
    if (!course) {
      throw new CustomError(
        "course not found",
        "COURSE",
        HttpErrorStatus.NotFound
      );
    }
    return await this.courseRepo.delete(id);
  }
}

export const courseService = new CourseService();
