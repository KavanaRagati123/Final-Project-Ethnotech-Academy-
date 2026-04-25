package com.example.SmartHire.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import com.example.SmartHire.model.Job;

import java.util.List;

@Repository
public interface JobRepo extends JpaRepository<Job, Long> {

    // Custom: find jobs with CGPA eligibility
    List<Job> findByMinCgpaLessThanEqual(double cgpa);
}