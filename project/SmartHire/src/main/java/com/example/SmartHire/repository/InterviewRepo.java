package com.example.SmartHire.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import com.example.SmartHire.model.Interview;

import java.util.List;

@Repository
public interface InterviewRepo extends JpaRepository<Interview, Long> {

    // Get interviews for a student
    List<Interview> findByStudentId(Long studentId);

    // Get interviews for a job
    List<Interview> findByJobId(Long jobId);

    // Get scheduled interviews
    List<Interview> findByStatus(String status);
}