package com.example.SmartHire.model;

import jakarta.persistence.*;
import lombok.Data;

@Entity
@Data
public class Job {
 @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
 private Long id;
 private String company,role,tags;
 private double minCgpa;

 public String getCompany(){return company;}
 public void setCompany(String c){this.company=c;}
 public String getRole(){return role;}
 public void setRole(String r){this.role=r;}
 public double getMinCgpa(){return minCgpa;}
 public void setMinCgpa(double m){this.minCgpa=m;}
}