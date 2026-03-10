import { IsString, IsEmail, IsInt, MinLength, Min, Max } from 'class-validator';

/**
 * CreateStudentDto — validates the request body for POST /api/students
 * class-validator decorators run automatically via the global ValidationPipe.
 */
export class CreateStudentDto {
  @IsString()
  @MinLength(2, { message: 'Name must be at least 2 characters.' })
  name: string;

  @IsEmail({}, { message: 'Please provide a valid email address.' })
  email: string;

  @IsInt({ message: 'Age must be a whole number.' })
  @Min(10, { message: 'Age must be at least 10.' })
  @Max(100, { message: 'Age must be at most 100.' })
  age: number;
}
