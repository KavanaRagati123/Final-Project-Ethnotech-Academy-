package com.example.SmartHire.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import com.example.SmartHire.model.Application;

import java.util.List;

@Repository
public interface ApplicationRepo extends JpaRepository<Application, Long> {

    // Get applications by student
    List<Application> findByStudentId(Long studentId);

    // Get applications by job
    List<Application> findByJobId(Long jobId);

    // Filter by status (APPLIED, SELECTED, REJECTED)
    List<Application> findByStatus(String status);
}