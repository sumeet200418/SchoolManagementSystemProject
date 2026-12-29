package com.School.SchoolManagement.repository;
import com.School.SchoolManagement.entity.BookIssue;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;
public interface BookIssueRepository extends JpaRepository<BookIssue, Long> {
    List<BookIssue> findByStatus(String status);
}