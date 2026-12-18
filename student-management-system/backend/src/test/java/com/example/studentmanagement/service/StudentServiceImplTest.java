package com.example.studentmanagement.service;

import com.example.studentmanagement.dto.StudentRequestDto;
import com.example.studentmanagement.dto.StudentResponseDto;
import com.example.studentmanagement.entity.Student;
import com.example.studentmanagement.exception.DuplicateResourceException;
import com.example.studentmanagement.exception.ResourceNotFoundException;
import com.example.studentmanagement.repository.StudentRepository;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.ArgumentCaptor;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.never;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
class StudentServiceImplTest {

    @Mock
    private StudentRepository studentRepository;

    @InjectMocks
    private StudentServiceImpl studentService;

    private StudentRequestDto validRequest;
    private Student existingStudent;

    @BeforeEach
    void setUp() {
        validRequest = new StudentRequestDto(
                "  Alice Johnson  ",
                "  ALICE@Example.com ",
                " +1 555-0100 ",
                " Computer Science ",
                "Female",
                " 123 Campus Way ",
                LocalDate.of(2026, 1, 15));

        existingStudent = new Student(
                1L,
                "Alice Johnson",
                "alice@example.com",
                "+1 555-0100",
                "Computer Science",
                "Female",
                "123 Campus Way",
                LocalDate.of(2026, 1, 15));
    }

    @Test
    void createStudent_normalizesAndSavesStudent() {
        when(studentRepository.existsByEmailIgnoreCase("alice@example.com")).thenReturn(false);
        when(studentRepository.save(any(Student.class))).thenReturn(existingStudent);

        StudentResponseDto result = studentService.createStudent(validRequest);

        ArgumentCaptor<Student> captor = ArgumentCaptor.forClass(Student.class);
        verify(studentRepository).save(captor.capture());
        Student savedArg = captor.getValue();
        assertThat(savedArg.getFullName()).isEqualTo("Alice Johnson");
        assertThat(savedArg.getEmail()).isEqualTo("alice@example.com");
        assertThat(savedArg.getPhoneNumber()).isEqualTo("+1 555-0100");
        assertThat(savedArg.getCourse()).isEqualTo("Computer Science");
        assertThat(savedArg.getAddress()).isEqualTo("123 Campus Way");

        assertThat(result.getId()).isEqualTo(1L);
        assertThat(result.getEmail()).isEqualTo("alice@example.com");
    }

    @Test
    void createStudent_throwsDuplicateWhenEmailExists() {
        when(studentRepository.existsByEmailIgnoreCase("alice@example.com")).thenReturn(true);

        assertThatThrownBy(() -> studentService.createStudent(validRequest))
                .isInstanceOf(DuplicateResourceException.class)
                .hasMessageContaining("alice@example.com");

        verify(studentRepository, never()).save(any());
    }

    @Test
    void getAllStudents_withoutSearchReturnsAllOrdered() {
        when(studentRepository.findAllByOrderByIdDesc()).thenReturn(List.of(existingStudent));

        List<StudentResponseDto> result = studentService.getAllStudents(null);

        assertThat(result).hasSize(1);
        assertThat(result.get(0).getFullName()).isEqualTo("Alice Johnson");
        verify(studentRepository).findAllByOrderByIdDesc();
    }

    @Test
    void getAllStudents_withBlankSearchReturnsAllOrdered() {
        when(studentRepository.findAllByOrderByIdDesc()).thenReturn(List.of(existingStudent));

        List<StudentResponseDto> result = studentService.getAllStudents("   ");

        assertThat(result).hasSize(1);
        verify(studentRepository).findAllByOrderByIdDesc();
    }

    @Test
    void getAllStudents_withSearchFiltersByNameOrEmail() {
        when(studentRepository
                .findByFullNameContainingIgnoreCaseOrEmailContainingIgnoreCaseOrderByIdDesc("alice", "alice"))
                .thenReturn(List.of(existingStudent));

        List<StudentResponseDto> result = studentService.getAllStudents(" alice ");

        assertThat(result).hasSize(1);
        verify(studentRepository)
                .findByFullNameContainingIgnoreCaseOrEmailContainingIgnoreCaseOrderByIdDesc("alice", "alice");
    }

    @Test
    void getStudentById_throwsNotFoundWhenMissing() {
        when(studentRepository.findById(99L)).thenReturn(Optional.empty());

        assertThatThrownBy(() -> studentService.getStudentById(99L))
                .isInstanceOf(ResourceNotFoundException.class)
                .hasMessageContaining("99");
    }

    @Test
    void updateStudent_updatesWhenEmailBelongsToSameStudent() {
        when(studentRepository.findById(1L)).thenReturn(Optional.of(existingStudent));
        when(studentRepository.existsByEmailIgnoreCaseAndIdNot("alice@example.com", 1L)).thenReturn(false);
        when(studentRepository.save(existingStudent)).thenReturn(existingStudent);

        StudentResponseDto result = studentService.updateStudent(1L, validRequest);

        assertThat(result.getId()).isEqualTo(1L);
        verify(studentRepository).save(existingStudent);
    }

    @Test
    void updateStudent_throwsDuplicateWhenEmailUsedByAnotherStudent() {
        when(studentRepository.findById(1L)).thenReturn(Optional.of(existingStudent));
        when(studentRepository.existsByEmailIgnoreCaseAndIdNot("alice@example.com", 1L)).thenReturn(true);

        assertThatThrownBy(() -> studentService.updateStudent(1L, validRequest))
                .isInstanceOf(DuplicateResourceException.class)
                .hasMessageContaining("alice@example.com");

        verify(studentRepository, never()).save(any());
    }

    @Test
    void deleteStudent_deletesExistingStudent() {
        when(studentRepository.findById(1L)).thenReturn(Optional.of(existingStudent));

        studentService.deleteStudent(1L);

        verify(studentRepository).delete(existingStudent);
    }
}
