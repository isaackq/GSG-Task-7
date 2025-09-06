import { courseSeed } from "../../seed/course.seed";
import { BaseRepository } from "../../shared/base.repository";
import { Course } from "./course.entity";

export class CourseRepository extends BaseRepository<Course> {
  private idCounter: number = 1;

  constructor(data: Course[]) {
    super(data);
  }

  async create(course: Omit<Course, "id">): Promise<Course> {
    const newCourse: Course = {
      ...course,
      id: String(this.idCounter++),
    };

    return await super.create(newCourse);
  }
}

export const courseRepository = new CourseRepository(courseSeed);
