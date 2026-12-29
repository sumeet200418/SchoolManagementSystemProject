package com.School.SchoolManagement.entity;

import jakarta.persistence.*;
import lombok.Data;

@Entity
@Table(name = "timetable_entries")
@Data
public class TimetableEntry {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private Long classId;
    private String className;
    private Long sectionId;
    private String sectionName;
    private Long subjectId;
    private String subjectName;
    private Long teacherId;
    private String teacherName;

    @Column(nullable = false)
    private String dayOfWeek; // MONDAY .. SATURDAY

    @Column(nullable = false)
    private String startTime; // e.g., 09:00

    @Column(nullable = false)
    private String endTime; // e.g., 09:45

    private String roomNumber;
}
