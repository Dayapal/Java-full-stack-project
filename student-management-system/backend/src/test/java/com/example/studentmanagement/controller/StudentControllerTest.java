package com.example.studentmanagement.controller;

import com.example.studentmanagement.dto.StudentRequestDto;
import com.example.studentmanagement.dto.StudentResponseDto;
import com.example.studentmanagement.exception.DuplicateResourceException;
import com.example.studentmanagement.exception.GlobalExceptionHandler;
import com.example.studentmanagement.exception.ResourceNotFoundException;
import com.example.studentmanagement.service.StudentService;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.WebMvcTest;
import org.springframework.context.annotation.Import;
import org.springframework.http.MediaType;
import org.springframework.test.context.bean.override.mockito.MockitoBean;
import org.springframework.test.web.servlet.MockMvc;

import java.time.LocalDate;
import java.util.List;

import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.eq;
import static org.mockito.Mockito.doNothing;
import static org.mockito.Mockito.when;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.delete;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.put;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@WebMvcTest(StudentController.class)
@Import(GlobalExceptionHandler.class)
class StudentControllerTest {

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private ObjectMapper objectMapper;

    @MockitoBean
    private StudentService studentService;

    private StudentResponseDto sampleResponse() {
        return new StudentResponseDto(
                1L,
                "Alice Johnson",
                "alice@example.com",
                "+1 555-0100",
                "Computer Science",
                "Female",
                "123 Campus Way",
                LocalDate.of(2026, 1, 15));
    }

    private StudentRequestDto sampleRequest() {
        return new StudentRequestDto(
                "Alice Johnson",
                "alice@example.com",
                "+1 555-0100",
                "Computer Science",
                "Female",
                "123 Campus Way",
                LocalDate.of(2026, 1, 15));
    }

    @Test
    void createStudent_returns201WhenValid() throws Exception {
        when(studentService.createStudent(any(StudentRequestDto.class))).thenReturn(sampleResponse());

        mockMvc.perform(post("/api/students")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(sampleRequest())))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.id").value(1))
                .andExpect(jsonPath("$.fullName").value("Alice Johnson"))
                .andExpect(jsonPath("$.enrollmentDate").value("2026-01-15"));
    }

    @Test
    void createStudent_returns400WithFieldErrorsWhenInvalid() throws Exception {
        StudentRequestDto invalid = new StudentRequestDto(
                "",
                "not-an-email",
                "123",
                "",
                "Unknown",
                "ab",
                null);

        mockMvc.perform(post("/api/students")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(invalid)))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.status").value(400))
                .andExpect(jsonPath("$.fieldErrors.fullName").exists())
                .andExpect(jsonPath("$.fieldErrors.email").exists())
                .andExpect(jsonPath("$.fieldErrors.phoneNumber").exists())
                .andExpect(jsonPath("$.fieldErrors.gender").exists());
    }

    @Test
    void createStudent_returns409WhenDuplicateEmail() throws Exception {
        when(studentService.createStudent(any(StudentRequestDto.class)))
                .thenThrow(new DuplicateResourceException("A student with email 'alice@example.com' already exists."));

        mockMvc.perform(post("/api/students")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(sampleRequest())))
                .andExpect(status().isConflict())
                .andExpect(jsonPath("$.status").value(409))
                .andExpect(jsonPath("$.message").value("A student with email 'alice@example.com' already exists."));
    }

    @Test
    void getAllStudents_returnsListAndPassesSearch() throws Exception {
        when(studentService.getAllStudents("alice")).thenReturn(List.of(sampleResponse()));

        mockMvc.perform(get("/api/students").param("search", "alice"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$[0].id").value(1))
                .andExpect(jsonPath("$[0].email").value("alice@example.com"));
    }

    @Test
    void getStudentById_returns404WhenNotFound() throws Exception {
        when(studentService.getStudentById(42L))
                .thenThrow(new ResourceNotFoundException("Student not found with id: 42"));

        mockMvc.perform(get("/api/students/42"))
                .andExpect(status().isNotFound())
                .andExpect(jsonPath("$.status").value(404))
                .andExpect(jsonPath("$.message").value("Student not found with id: 42"));
    }

    @Test
    void updateStudent_returns200WhenValid() throws Exception {
        when(studentService.updateStudent(eq(1L), any(StudentRequestDto.class))).thenReturn(sampleResponse());

        mockMvc.perform(put("/api/students/1")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(sampleRequest())))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.id").value(1));
    }

    @Test
    void deleteStudent_returns204() throws Exception {
        doNothing().when(studentService).deleteStudent(1L);

        mockMvc.perform(delete("/api/students/1"))
                .andExpect(status().isNoContent());
    }
}
