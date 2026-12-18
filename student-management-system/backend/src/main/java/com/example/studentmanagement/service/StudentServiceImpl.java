package com.example.studentmanagement.service;

import com.example.studentmanagement.dto.StudentRequestDto;
import com.example.studentmanagement.dto.StudentResponseDto;
import com.example.studentmanagement.entity.Student;
import com.example.studentmanagement.exception.DuplicateResourceException;
import com.example.studentmanagement.exception.ResourceNotFoundException;
import com.example.studentmanagement.repository.StudentRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@Transactional
public class StudentServiceImpl implements StudentService {

    private final StudentRepository studentRepository;

    public StudentServiceImpl(StudentRepository studentRepository) {
        this.studentRepository = studentRepository;
    }

    @Override
    public StudentResponseDto createStudent(StudentRequestDto requestDto) {
        String normalizedEmail = requestDto.getEmail().trim().toLowerCase();
        if (studentRepository.existsByEmailIgnoreCase(normalizedEmail)) {
            throw new DuplicateResourceException(
                    "A student with email '" + normalizedEmail + "' already exists.");
        }

        Student student = new Student();
        applyRequestToEntity(requestDto, student, normalizedEmail);

        Student savedStudent = studentRepository.save(student);
        return toResponseDto(savedStudent);
    }

    @Override
    @Transactional(readOnly = true)
    public List<StudentResponseDto> getAllStudents(String search) {
        List<Student> students;
        if (search != null && !search.trim().isEmpty()) {
            String keyword = search.trim();
            students = studentRepository
                    .findByFullNameContainingIgnoreCaseOrEmailContainingIgnoreCaseOrderByIdDesc(
                            keyword, keyword);
        } else {
            students = studentRepository.findAllByOrderByIdDesc();
        }
        return students.stream().map(this::toResponseDto).toList();
    }

    @Override
    @Transactional(readOnly = true)
    public StudentResponseDto getStudentById(Long id) {
        Student student = findStudentOrThrow(id);
        return toResponseDto(student);
    }

    @Override
    public StudentResponseDto updateStudent(Long id, StudentRequestDto requestDto) {
        Student existing = findStudentOrThrow(id);
        String normalizedEmail = requestDto.getEmail().trim().toLowerCase();

        if (studentRepository.existsByEmailIgnoreCaseAndIdNot(normalizedEmail, id)) {
            throw new DuplicateResourceException(
                    "Another student already uses email '" + normalizedEmail + "'.");
        }

        applyRequestToEntity(requestDto, existing, normalizedEmail);

        Student updated = studentRepository.save(existing);
        return toResponseDto(updated);
    }

    @Override
    public void deleteStudent(Long id) {
        Student existing = findStudentOrThrow(id);
        studentRepository.delete(existing);
    }

    private Student findStudentOrThrow(Long id) {
        return studentRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException(
                        "Student not found with id: " + id));
    }

    private void applyRequestToEntity(
            StudentRequestDto requestDto,
            Student student,
            String normalizedEmail) {
        student.setFullName(requestDto.getFullName().trim());
        student.setEmail(normalizedEmail);
        student.setPhoneNumber(requestDto.getPhoneNumber().trim());
        student.setCourse(requestDto.getCourse().trim());
        student.setGender(requestDto.getGender().trim());
        student.setAddress(requestDto.getAddress().trim());
        student.setEnrollmentDate(requestDto.getEnrollmentDate());
    }

    private StudentResponseDto toResponseDto(Student student) {
        return new StudentResponseDto(
                student.getId(),
                student.getFullName(),
                student.getEmail(),
                student.getPhoneNumber(),
                student.getCourse(),
                student.getGender(),
                student.getAddress(),
                student.getEnrollmentDate());
    }
}
