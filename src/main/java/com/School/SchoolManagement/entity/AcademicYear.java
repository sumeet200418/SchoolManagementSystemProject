package com.School.SchoolManagement.entity;

import jakarta.persistence.*;
import lombok.Data;
import java.time.LocalDate;

@Entity
@Table(name = "academic_years")
@Data
public class AcademicYear {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, unique = true)
    private String name; // e.g., 2026-27

    private LocalDate startDate;
    private LocalDate endDate;
    private Boolean active = false;
    private Long instituteId;
}
