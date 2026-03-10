import {
  Injectable,
  NotFoundException,
  ConflictException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Student } from './student.entity';
import { CreateStudentDto } from './dto/create-student.dto';
import { UpdateStudentDto } from './dto/update-student.dto';

@Injectable()
export class StudentsService {
  constructor(
    @InjectRepository(Student)
    private readonly repo: Repository<Student>,
  ) {}

  // ── READ ALL ───────────────────────────────────────────────────────────────

  async findAll(search?: string): Promise<Student[]> {
    if (search) {
      return this.repo
        .createQueryBuilder('student')
        .where('LOWER(student.name) LIKE :search', { search: `%${search.toLowerCase()}%` })
        .orWhere('LOWER(student.email) LIKE :search', { search: `%${search.toLowerCase()}%` })
        .orderBy('student.createdAt', 'DESC')
        .getMany();
    }
    return this.repo.find({ order: { createdAt: 'DESC' } });
  }

  // ── READ ONE ───────────────────────────────────────────────────────────────

  async findOne(id: string): Promise<Student> {
    const student = await this.repo.findOne({ where: { id } });
    if (!student) {
      throw new NotFoundException(`Student with id "${id}" not found.`);
    }
    return student;
  }

  // ── CREATE ─────────────────────────────────────────────────────────────────

  async create(dto: CreateStudentDto): Promise<Student> {
    // Check for duplicate email
    const existing = await this.repo.findOne({ where: { email: dto.email } });
    if (existing) {
      throw new ConflictException(`Email "${dto.email}" is already registered.`);
    }

    const student = this.repo.create(dto);
    return this.repo.save(student);
  }

  // ── UPDATE ─────────────────────────────────────────────────────────────────

  async update(id: string, dto: UpdateStudentDto): Promise<Student> {
    const student = await this.findOne(id); // throws 404 if not found

    // If email is being changed, check it's not taken by another student
    if (dto.email && dto.email !== student.email) {
      const emailTaken = await this.repo.findOne({ where: { email: dto.email } });
      if (emailTaken) {
        throw new ConflictException(`Email "${dto.email}" is already registered.`);
      }
    }

    Object.assign(student, dto);
    return this.repo.save(student);
  }

  // ── DELETE ─────────────────────────────────────────────────────────────────

  async remove(id: string): Promise<{ message: string }> {
    const student = await this.findOne(id); // throws 404 if not found
    await this.repo.remove(student);
    return { message: `Student "${student.name}" deleted successfully.` };
  }
}
