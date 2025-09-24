package com.example.jobportal.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.stereotype.Service;

@Service
public class EmailService {

    @Autowired
    private JavaMailSender mailSender;

    public void sendEmail(String to, String subject, String body) {
        try {
            SimpleMailMessage message = new SimpleMailMessage();
            message.setTo(to);
            message.setSubject(subject);
            message.setText(body);
            // Set the 'from' address from application.properties
            // Note: Some email providers may override this with the authenticated user's email
            // message.setFrom("your-email@example.com"); // This is often configured globally
            mailSender.send(message);
        } catch (Exception e) {
            // In a real application, you'd want to log this error more robustly
            System.err.println("Error sending email: " + e.getMessage());
        }
    }
}