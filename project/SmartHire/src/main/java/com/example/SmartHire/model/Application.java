package com.example.SmartHire.model;

import jakarta.persistence.*;
import lombok.Data;

@Entity
@Data
public class Application {
 @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
 private Long id;
 private Long studentId,jobId;
 private String status;

 public void setStatus(String s){this.status=s;}
}