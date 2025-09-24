package com.example.jobportal.service;

import com.example.jobportal.model.JobApplication;
import com.example.jobportal.repository.JobApplicationRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.Optional;

@Service
public class JobApplicationService {

    @Autowired
    private JobApplicationRepository jobApplicationRepository;

    @Autowired
    private EmailService emailService;

    public JobApplication applyForJob(JobApplication application) {
        application.setApplicationDate(LocalDate.now());
        application.setStatus("APPLIED");
        JobApplication savedApplication = jobApplicationRepository.save(application);

        // Send confirmation email to applicant
        String applicantEmail = savedApplication.getApplicant().getEmail();
        String jobTitle = savedApplication.getJobPosting().getJobTitle();
        String applicantSubject = "Application Confirmation for " + jobTitle;
        String applicantBody = "Dear " + savedApplication.getApplicant().getName() + ",\n\n"
                + "Thank you for applying for the position of " + jobTitle + ". "
                + "We have received your application and will review it shortly.\n\n"
                + "Best regards,\nThe Job Portal Team";
        emailService.sendEmail(applicantEmail, applicantSubject, applicantBody);

        // Send notification email to recruiter
        String recruiterEmail = savedApplication.getJobPosting().getRecruiter().getEmail();
        String recruiterSubject = "New Application for " + jobTitle;
        String recruiterBody = "Dear " + savedApplication.getJobPosting().getRecruiter().getName() + ",\n\n"
                + "A new candidate, " + savedApplication.getApplicant().getName() + ", has applied for the job '" + jobTitle + "'.\n\n"
                + "You can review the application in your dashboard.\n\n"
                + "Best regards,\nThe Job Portal Team";
        emailService.sendEmail(recruiterEmail, recruiterSubject, recruiterBody);

        return savedApplication;
    }

    public Optional<JobApplication> updateApplicationStatus(Long applicationId, String status) {
        Optional<JobApplication> applicationOptional = jobApplicationRepository.findById(applicationId);
        if (applicationOptional.isPresent()) {
            JobApplication application = applicationOptional.get();
            application.setStatus(status);
            JobApplication updatedApplication = jobApplicationRepository.save(application);

            // Notify applicant of status change
            String applicantEmail = updatedApplication.getApplicant().getEmail();
            String jobTitle = updatedApplication.getJobPosting().getJobTitle();
            String subject = "Update on your application for " + jobTitle;
            String body = "Dear " + updatedApplication.getApplicant().getName() + ",\n\n"
                    + "The status of your application for the position of " + jobTitle + " has been updated to: " + status + ".\n\n"
                    + "Best regards,\nThe Job Portal Team";
            emailService.sendEmail(applicantEmail, subject, body);

            return Optional.of(updatedApplication);
        }
        return Optional.empty();
    }
}