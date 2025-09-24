package com.example.jobportal.controller;

import com.example.jobportal.model.JobApplication;
import com.example.jobportal.service.JobApplicationService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/applications")
public class JobApplicationController {

    @Autowired
    private JobApplicationService jobApplicationService;

    @PostMapping
    @PreAuthorize("hasAuthority('JOB_SEEKER')")
    public JobApplication applyForJob(@RequestBody JobApplication application) {
        // In a real app, you'd set the applicant from the authenticated principal
        return jobApplicationService.applyForJob(application);
    }

    @PutMapping("/{id}/status")
    @PreAuthorize("hasAuthority('RECRUITER')")
    public ResponseEntity<JobApplication> updateApplicationStatus(
            @PathVariable Long id,
            @RequestBody String status) { // Expecting a simple string for the status
        return jobApplicationService.updateApplicationStatus(id, status)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }
}