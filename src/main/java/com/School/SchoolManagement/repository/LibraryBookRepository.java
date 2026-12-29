package com.School.SchoolManagement.repository;
import com.School.SchoolManagement.entity.LibraryBook;
import org.springframework.data.jpa.repository.JpaRepository;
public interface LibraryBookRepository extends JpaRepository<LibraryBook, Long> {}