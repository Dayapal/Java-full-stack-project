package com.example.studentmanagement;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

/**
 * Entry point of the Student Management Spring Boot application.
 *
 * @SpringBootApplication enables:
 * 1. Auto-configuration (sets up web server, JPA, JSON converter automatically)
 * 2. Component scanning (discovers controllers, services, repositories in sub-packages)
 * 3. Configuration support
 */
@SpringBootApplication
public class StudentManagementApplication {

    public static void main(String[] args) {
        SpringApplication.run(StudentManagementApplication.class, args);
    }
}
