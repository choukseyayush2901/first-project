import {
  Body,
  Controller,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  ParseIntPipe,
  Post,
} from '@nestjs/common';
import { StudentService } from './student.service';
import { StudentInterface } from './interfaces/student.interface';

@Controller('student')
export class StudentController {
  constructor(private readonly studentService: StudentService) {}

  // find all
  @Get()
  findAll(): StudentInterface[] {
    return this.studentService.findAll();
  }

  //findOne

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.studentService.findOne(id);
  }

  @Post()
  @HttpCode(HttpStatus.CREATED)
  create(@Body() createStudentData: Omit<StudentInterface, 'id'>) {
    return this.studentService.create(createStudentData);
  }
}
