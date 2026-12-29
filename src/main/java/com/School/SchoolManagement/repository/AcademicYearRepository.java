package com.School.SchoolManagement.repository;
import com.School.SchoolManagement.entity.AcademicYear;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.Optional;
public interface AcademicYearRepository extends JpaRepository<AcademicYear, Long> {
    Optional<AcademicYear> findFirstByActiveTrue();
}