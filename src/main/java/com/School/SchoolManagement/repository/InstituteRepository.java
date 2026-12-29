package com.School.SchoolManagement.repository;
import com.School.SchoolManagement.entity.Institute;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;
public interface InstituteRepository extends JpaRepository<Institute, Long> {
    List<Institute> findByActiveTrue();
}