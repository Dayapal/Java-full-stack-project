package com.example.studentmanagement.repository;

import com.example.studentmanagement.entity.Student;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

/**
 * Spring Data JPA repository for Student entities.
 *
 * By extending JpaRepository<Student, Long>, Spring automatically generates
 * CRUD methods like findAll(), findById(), save(), deleteById(), and existsById()
 * without requiring manual SQL.
 */
@Repository
public interface StudentRepository extends JpaRepository<Student, Long> {

    /**
     * Checks if any student already uses the given email (case-insensitive).
     */
    boolean existsByEmailIgnoreCase(String email);

    /**
     * Checks if another student (with a different ID) already uses the given email.
     * Used during updates so a student can keep their own existing email.
     */
    boolean existsByEmailIgnoreCaseAndIdNot(String email, Long id);

    /**
     * Searches students whose full name or email contains the given keyword.
     */
    List<Student> findByFullNameContainingIgnoreCaseOrEmailContainingIgnoreCaseOrderByIdDesc(
            String fullNameKeyword,
            String emailKeyword);

    /**
     * Returns all students ordered newest-created ID first.
     */
    List<Student> findAllByOrderByIdDesc();
}
