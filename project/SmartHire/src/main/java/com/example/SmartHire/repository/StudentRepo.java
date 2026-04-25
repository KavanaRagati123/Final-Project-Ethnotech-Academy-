package com.example.SmartHire.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import com.example.SmartHire.model.Student;

@Repository
public interface StudentRepo extends JpaRepository<Student, Long> {

    // Find student by email (used for login)
    Student findByEmail(String email);
}