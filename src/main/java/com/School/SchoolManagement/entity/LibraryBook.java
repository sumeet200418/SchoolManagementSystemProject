package com.School.SchoolManagement.entity;

import jakarta.persistence.*;
import lombok.Data;

@Entity
@Table(name = "library_books")
@Data
public class LibraryBook {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(unique = true)
    private String isbn;

    @Column(nullable = false)
    private String title;

    private String author;
    private String category;
    private Integer totalCopies = 1;
    private Integer availableCopies = 1;
    private String shelfLocation;
}
