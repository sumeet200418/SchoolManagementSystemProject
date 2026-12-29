package com.School.SchoolManagement.entity;

import jakarta.persistence.*;
import lombok.Data;
import java.time.LocalDate;

@Entity
@Table(name = "notices")
@Data
public class Notice {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String title;

    @Column(length = 2000, nullable = false)
    private String content;

    private String audience; // ALL, TEACHERS, STUDENTS, PARENTS
    private String priority; // LOW, NORMAL, HIGH, URGENT
    private LocalDate publishDate;
    private LocalDate expiryDate;
    private String postedBy;
    private Boolean active = true;

    @PrePersist
    public void prePersist() {
        if (publishDate == null) publishDate = LocalDate.now();
        if (audience == null || audience.isBlank()) audience = "ALL";
        if (priority == null || priority.isBlank()) priority = "NORMAL";
    }
}
