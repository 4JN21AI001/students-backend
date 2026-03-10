import { IsString, IsEmail, IsInt, MinLength, Min, Max, IsOptional } from 'class-validator';

/**
 * UpdateStudentDto — validates the request body for PUT /api/students/:id
 * All fields are optional so partial updates are supported.
 */
export class UpdateStudentDto {
  @IsOptional()
  @IsString()
  @MinLength(2, { message: 'Name must be at least 2 characters.' })
  name?: string;

  @IsOptional()
  @IsEmail({}, { message: 'Please provide a valid email address.' })
  email?: string;

  @IsOptional()
  @IsInt({ message: 'Age must be a whole number.' })
  @Min(10, { message: 'Age must be at least 10.' })
  @Max(100, { message: 'Age must be at most 100.' })
  age?: number;
}
