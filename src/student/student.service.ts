import { Injectable, NotFoundException } from '@nestjs/common';
import { StudentInterface } from './interfaces/student.interface';

@Injectable()
export class StudentService {
  private students: StudentInterface[] = [
    {
      id: 1,
      name: 'Ayush',
      class: 12,
      address: 'madan mahal jabalpur',
      contactNo: 9977996787,
    },
    {
      id: 2,
      name: 'Ayushi',
      class: 12,
      address: 'wright town jabalpur',
      contactNo: 9589260609,
    },
    {
      id: 3,
      name: 'Arjun',
      class: 12,
      address: 'civil lines jabalpur',
      contactNo: 923456788,
    },
    {
      id: 4,
      name: 'trump',
      class: 12,
      address: 'sadar jabalpur',
      contactNo: 9878675654,
    },
  ];

  // find all
  findAll(): StudentInterface[] {
    return this.students;
  }

  // findOne

  findOne(id: number) {
    const data = this.findAll().find((stu) => stu.id === id);

    if (!data) {
      throw new NotFoundException(
        `no student with is ${id} found try again...`,
      );
    }
    return data;
  }

  //PostOne
  create(createStudentData: Omit<StudentInterface, 'id'>) {
    const newStudent: StudentInterface = {
      id: this.students.length + 1,
      ...createStudentData,
    };
    this.students.push(newStudent);
    return newStudent;
  }
}
