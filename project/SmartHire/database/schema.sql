CREATE DATABASE smarthire;
USE smarthire;

CREATE TABLE student(
 id BIGINT AUTO_INCREMENT PRIMARY KEY,
 name VARCHAR(100),
 email VARCHAR(100),
 password VARCHAR(100),
 branch VARCHAR(50),
 cgpa DOUBLE
);

CREATE TABLE job(
 id BIGINT AUTO_INCREMENT PRIMARY KEY,
 company VARCHAR(100),
 role VARCHAR(100),
 min_cgpa DOUBLE
);

CREATE TABLE application(
 id BIGINT AUTO_INCREMENT PRIMARY KEY,
 student_id BIGINT,
 job_id BIGINT,
 status VARCHAR(50)
);

CREATE TABLE interview(
 id BIGINT AUTO_INCREMENT PRIMARY KEY,
 student_id BIGINT,
 job_id BIGINT,
 date VARCHAR(20),
 time_slot VARCHAR(20),
 status VARCHAR(50)
);