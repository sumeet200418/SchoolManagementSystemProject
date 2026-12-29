package com.School.SchoolManagement.entity;

import jakarta.persistence.*;
import lombok.Data;
import java.time.LocalDate;

@Entity
@Table(name = "leave_requests")
@Data
public class LeaveRequest {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String applicantType; // STUDENT, TEACHER
    private Long applicantId;
    private String applicantName;
    private LocalDate startDate;
    private LocalDate endDate;
    private String reason;
    private String status; // PENDING, APPROVED, REJECTED
    private String reviewedBy;
    private String reviewRemarks;

    @PrePersist
    public void prePersist() {
        if (status == null || status.isBlank()) status = "PENDING";
    }
}
