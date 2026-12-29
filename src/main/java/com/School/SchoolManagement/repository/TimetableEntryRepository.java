package com.School.SchoolManagement.repository;
import com.School.SchoolManagement.entity.TimetableEntry;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;
public interface TimetableEntryRepository extends JpaRepository<TimetableEntry, Long> {
    List<TimetableEntry> findByClassId(Long classId);
    List<TimetableEntry> findByTeacherId(Long teacherId);
    List<TimetableEntry> findByTeacherIdAndDayOfWeekAndStartTime(Long teacherId, String dayOfWeek, String startTime);
}