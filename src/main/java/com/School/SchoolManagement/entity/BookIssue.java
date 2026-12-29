package com.School.SchoolManagement.entity;

import jakarta.persistence.*;
import lombok.Data;
import java.math.BigDecimal;
import java.time.LocalDate;

@Entity
@Table(name = "book_issues")
@Data
public class BookIssue {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private Long bookId;
    private String bookTitle;
    private Long studentId;
    private String studentName;
    private LocalDate issueDate;
    private LocalDate dueDate;
    private LocalDate returnDate;
    private BigDecimal fineAmount = BigDecimal.ZERO;
    private String status; // ISSUED, RETURNED, OVERDUE

    @PrePersist
    public void prePersist() {
        if (issueDate == null) issueDate = LocalDate.now();
        if (dueDate == null) dueDate = issueDate.plusDays(14);
        if (status == null || status.isBlank()) status = "ISSUED";
    }
}
