package com.example.jobportal.controller;

import com.example.jobportal.model.JobPosting;
import com.example.jobportal.service.JobPostingService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/jobs")
public class JobPostingController {

    @Autowired
    private JobPostingService jobPostingService;

    @GetMapping
    public List<JobPosting> getAllJobs() {
        return jobPostingService.findAll();
    }

    @GetMapping("/{id}")
    public ResponseEntity<JobPosting> getJobById(@PathVariable Long id) {
        return jobPostingService.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping
    @PreAuthorize("hasAuthority('RECRUITER')")
    public JobPosting createJob(@RequestBody JobPosting jobPosting) {
        // In a real app, you'd set the recruiter from the authenticated principal
        return jobPostingService.save(jobPosting);
    }

    @PutMapping("/{id}")
    @PreAuthorize("hasAuthority('RECRUITER')")
    public ResponseEntity<JobPosting> updateJob(@PathVariable Long id, @RequestBody JobPosting jobDetails) {
        return jobPostingService.findById(id)
                .map(job -> {
                    // Update fields
                    job.setJobTitle(jobDetails.getJobTitle());
                    job.setCompanyName(jobDetails.getCompanyName());
                    // ... set other fields
                    JobPosting updatedJob = jobPostingService.save(job);
                    return ResponseEntity.ok(updatedJob);
                }).orElse(ResponseEntity.notFound().build());
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasAuthority('RECRUITER')")
    public ResponseEntity<Void> deleteJob(@PathVariable Long id) {
        jobPostingService.deleteById(id);
        return ResponseEntity.noContent().build();
    }
}