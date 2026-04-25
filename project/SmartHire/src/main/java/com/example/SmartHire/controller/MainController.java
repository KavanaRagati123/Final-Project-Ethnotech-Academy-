package com.example.SmartHire.controller;

import com.example.SmartHire.model.*;
import com.example.SmartHire.repository.*;
import com.example.SmartHire.security.JwtUtil;
import org.springframework.web.bind.annotation.*;
import java.util.*;

@RestController
@RequestMapping("/api")
@CrossOrigin
public class MainController {

 private final StudentRepo sRepo;
 private final JobRepo jRepo;
 private final ApplicationRepo aRepo;
 private final InterviewRepo iRepo;

 public MainController(StudentRepo s,JobRepo j,ApplicationRepo a,InterviewRepo i){
  sRepo=s; jRepo=j; aRepo=a; iRepo=i;
 }

 @PostMapping("/login")
 public Map<String,String> login(@RequestBody Student s){
  Map<String,String> res=new HashMap<>();
  Student u=sRepo.findByEmail(s.getEmail());
  if(u!=null && u.getPassword().equals(s.getPassword())){
   res.put("token",new JwtUtil().generateToken(u.getEmail()));
   res.put("role", u.getRole());
   res.put("name", u.getName());
   res.put("id", String.valueOf(u.getId()));
  } else res.put("error","invalid");
  return res;
 }

 @PostMapping("/jobs")
 public Job addJob(@RequestBody Job j){ return jRepo.save(j); }

 @GetMapping("/jobs")
 public List<Job> getJobs(){ return jRepo.findAll(); }

 @GetMapping("/students")
 public List<Student> getStudents(){ return sRepo.findAll(); }

 @PostMapping("/apply")
 public Application apply(@RequestBody Application a){
  a.setStatus("APPLIED"); return aRepo.save(a);
 }

 @PostMapping("/schedule")
 public Interview schedule(@RequestBody Interview i){
  i.setStatus("Scheduled"); return iRepo.save(i);
 }

 @GetMapping("/analytics")
 public Map<String,Long> analytics(){
  Map<String,Long> m=new HashMap<>();
  m.put("students",sRepo.count());
  m.put("jobs",jRepo.count());
  m.put("applications",aRepo.count());
  return m;
 }

 // --- EXTRA FEATURES ENDPOINTS ---

 @GetMapping("/applications/full")
 public List<Map<String, Object>> getFullApplications() {
     List<Application> apps = aRepo.findAll();
     List<Map<String, Object>> res = new ArrayList<>();
     for (Application a : apps) {
         Map<String, Object> map = new HashMap<>();
         map.put("id", a.getId());
         map.put("status", a.getStatus());
         
         sRepo.findById(a.getStudentId()).ifPresent(s -> {
             map.put("studentName", s.getName());
             map.put("studentEmail", s.getEmail());
             map.put("branch", s.getBranch());
         });
         
         jRepo.findById(a.getJobId()).ifPresent(j -> {
             map.put("company", j.getCompany());
             map.put("role", j.getRole());
         });
         
         res.add(map);
     }
     return res;
 }

 @PostMapping("/applications/{id}/status")
 public Application updateAppStatus(@PathVariable Long id, @RequestBody Map<String, String> body) {
     Application a = aRepo.findById(id).orElseThrow();
     a.setStatus(body.get("status"));
     return aRepo.save(a);
 }

 @PutMapping("/students/{id}")
 public Student updateStudent(@PathVariable Long id, @RequestBody Student updated) {
     Student s = sRepo.findById(id).orElseThrow();
     s.setCgpa(updated.getCgpa());
     // s.setBranch(updated.getBranch()); // If needed
     return sRepo.save(s);
 }

 @GetMapping("/applications/student/{id}")
 public List<Map<String, Object>> getStudentApplications(@PathVariable Long id) {
     List<Application> apps = aRepo.findByStudentId(id);
     List<Map<String, Object>> res = new ArrayList<>();
     for (Application a : apps) {
         Map<String, Object> map = new HashMap<>();
         map.put("id", a.getId());
         map.put("status", a.getStatus());
         map.put("jobId", a.getJobId());
         
         jRepo.findById(a.getJobId()).ifPresent(j -> {
             map.put("company", j.getCompany());
             map.put("role", j.getRole());
         });
         res.add(map);
     }
     return res;
 }

 @GetMapping("/interviews/student/{id}")
 public List<Map<String, Object>> getStudentInterviews(@PathVariable Long id) {
     List<Interview> interviews = iRepo.findByStudentId(id);
     List<Map<String, Object>> res = new ArrayList<>();
     for (Interview i : interviews) {
         Map<String, Object> map = new HashMap<>();
         map.put("id", i.getId());
         map.put("date", i.getDate());
         map.put("timeSlot", i.getTimeSlot());
         map.put("status", i.getStatus());
         
         jRepo.findById(i.getJobId()).ifPresent(j -> {
             map.put("company", j.getCompany());
             map.put("role", j.getRole());
         });
         res.add(map);
     }
     return res;
 }
}
