package com.School.SchoolManagement.Controller;

import com.School.SchoolManagement.entity.TimetableEntry;
import com.School.SchoolManagement.repository.TimetableEntryRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/timetable")
@RequiredArgsConstructor
public class TimetableController {
    private final TimetableEntryRepository repository;

    @GetMapping
    public List<TimetableEntry> getAll() { return repository.findAll(); }

    @GetMapping("/class/{classId}")
    public List<TimetableEntry> getByClass(@PathVariable Long classId) { return repository.findByClassId(classId); }

    @GetMapping("/teacher/{teacherId}")
    public List<TimetableEntry> getByTeacher(@PathVariable Long teacherId) { return repository.findByTeacherId(teacherId); }

    @PostMapping
    public ResponseEntity<?> create(@RequestBody TimetableEntry entry) {
        if (entry.getTeacherId() != null) {
            var conflicts = repository.findByTeacherIdAndDayOfWeekAndStartTime(
                entry.getTeacherId(), entry.getDayOfWeek(), entry.getStartTime()
            );
            if (!conflicts.isEmpty()) {
                return ResponseEntity.badRequest().body(
                    Map.of("message", "Teacher scheduling conflict at " + entry.getDayOfWeek() + " " + entry.getStartTime())
                );
            }
        }
        return ResponseEntity.ok(repository.save(entry));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        if (!repository.existsById(id)) return ResponseEntity.notFound().build();
        repository.deleteById(id);
        return ResponseEntity.noContent().build();
    }
}
