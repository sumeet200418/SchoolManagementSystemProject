package com.School.SchoolManagement.entity;

import jakarta.persistence.*;
import lombok.Data;
import java.math.BigDecimal;

@Entity
@Table(name = "fee_structures")
@Data
public class FeeStructure {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String feeName;

    @Column(nullable = false)
    private BigDecimal amount;

    private String frequency; // MONTHLY, QUARTERLY, ANNUAL, ONE_TIME
    private Long classId;
    private String className;
    private Long academicYearId;
    private String description;
    private Boolean active = true;
}
