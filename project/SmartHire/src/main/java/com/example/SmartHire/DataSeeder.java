package com.example.SmartHire;

import java.util.Arrays;
import java.util.List;

import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import com.example.SmartHire.model.Application;
import com.example.SmartHire.model.Interview;
import com.example.SmartHire.model.Job;
import com.example.SmartHire.model.Student;
import com.example.SmartHire.repository.ApplicationRepo;
import com.example.SmartHire.repository.InterviewRepo;
import com.example.SmartHire.repository.JobRepo;
import com.example.SmartHire.repository.StudentRepo;

@Component
public class DataSeeder implements CommandLineRunner {

    private final JobRepo jobRepo;
    private final StudentRepo studentRepo;
    private final InterviewRepo interviewRepo;
    private final ApplicationRepo aRepo;

    public DataSeeder(JobRepo jobRepo, StudentRepo studentRepo, InterviewRepo interviewRepo, ApplicationRepo aRepo) {
        this.jobRepo = jobRepo;
        this.studentRepo = studentRepo;
        this.interviewRepo = interviewRepo;
        this.aRepo = aRepo;
    }

    @Override
    public void run(String... args) throws Exception {
        System.out.println(">>> [DataSeeder] Initializing SmartHire demo data...");

        // Seed default student if not exists
        if (studentRepo.count() == 0) {
            Student s1 = new Student();
            s1.setName("Demo Student");
            s1.setEmail("student@example.com");
            s1.setBranch("Computer Science");
            s1.setCgpa(8.5);
            s1.setPassword("password");
            s1.setRole("STUDENT");
            studentRepo.save(s1);

            Student r1 = new Student();
            r1.setName("Demo Recruiter");
            r1.setEmail("recruiter@example.com");
            r1.setPassword("password");
            r1.setRole("RECRUITER");
            studentRepo.save(r1);

            Student a1 = new Student();
            a1.setName("Demo Admin");
            a1.setEmail("admin@example.com");
            a1.setPassword("password");
            a1.setRole("ANALYTICS");
            studentRepo.save(a1);

            System.out.println(">>> [DataSeeder] Seeded default users: Student, Recruiter, Admin");
        }

        // Seed some random active job openings
        if (jobRepo.count() == 0) {
            Job j1 = new Job();
            j1.setCompany("Google");
            j1.setRole("Software Engineer");
            j1.setMinCgpa(8.0);
            j1.setTags("High Salary,Top Tier,On-site");

            Job j2 = new Job();
            j2.setCompany("Microsoft");
            j2.setRole("Technical Program Manager");
            j2.setMinCgpa(7.5);
            j2.setTags("Remote,Hybrid,Tech Titan");

            Job j3 = new Job();
            j3.setCompany("Apple");
            j3.setRole("iOS Developer");
            j3.setMinCgpa(8.5);
            j3.setTags("Hardware,Premium,Design-Led");

            Job j4 = new Job();
            j4.setCompany("Netflix");
            j4.setRole("Senior Backend Engineer");
            j4.setMinCgpa(9.0);
            j4.setTags("Streaming,Disruptive,Elite Team");

            Job j5 = new Job();
            j5.setCompany("Meta");
            j5.setRole("Frontend Specialist (React)");
            j5.setMinCgpa(7.0);
            j5.setTags("Metaverse,Social Tech,Innovation");

            Job j6 = new Job();
            j6.setCompany("Amazon");
            j6.setRole("Cloud Architect Inter");
            j6.setMinCgpa(8.2);
            j6.setTags("Cloud,Logistics,Global Scale");

            Job j7 = new Job();
            j7.setCompany("Tesla");
            j7.setRole("AI/ML Engineer");
            j7.setMinCgpa(8.8);
            j7.setTags("EV Pioneer,Clean Energy,Futuristic");

            jobRepo.saveAll(Arrays.asList(j1, j2, j3, j4, j5, j6, j7));
            System.out.println(">>> [DataSeeder] Seeded 7 random job openings.");
        }

        // Seed some sample interviews if not exists
        if (interviewRepo.count() == 0) {
            List<Student> students = studentRepo.findAll();
            List<Job> jobs = jobRepo.findAll();
            
            if (!students.isEmpty() && jobs.size() >= 2) {
                Student s = students.get(0);
                
                Interview i1 = new Interview();
                i1.setStudentId(s.getId());
                i1.setJobId(jobs.get(0).getId());
                i1.setDate("2026-04-25");
                i1.setTimeSlot("10:00 AM - 11:00 AM");
                i1.setStatus("Scheduled");

                Interview i2 = new Interview();
                i2.setStudentId(s.getId());
                i2.setJobId(jobs.get(1).getId());
                i2.setDate("2026-04-27");
                i2.setTimeSlot("02:00 PM - 03:00 PM");
                i2.setStatus("In Progress");

                interviewRepo.saveAll(Arrays.asList(i1, i2));
                System.out.println(">>> [DataSeeder] Seeded 2 sample interviews.");
            }
        }

        // Seed some sample applications if not exists
        if (aRepo.count() == 0) {
            List<Student> students = studentRepo.findAll();
            List<Job> jobs = jobRepo.findAll();
            if (!students.isEmpty() && jobs.size() >= 3) {
                Student s = students.get(0);
                
                Application a1 = new Application();
                a1.setStudentId(s.getId());
                a1.setJobId(jobs.get(0).getId());
                a1.setStatus("APPLIED");

                Application a2 = new Application();
                a2.setStudentId(s.getId());
                a2.setJobId(jobs.get(2).getId());
                a2.setStatus("SCREENING");

                aRepo.saveAll(Arrays.asList(a1, a2));
                System.out.println(">>> [DataSeeder] Seeded 2 sample applications.");
            }
        }
        System.out.println(">>> [DataSeeder] Initialization complete.");
    }
}
