package com.School.SchoolManagement.Controller;

import com.School.SchoolManagement.entity.AcademicYear;
import com.School.SchoolManagement.repository.AcademicYearRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/academic-years")
@RequiredArgsConstructor
public class AcademicYearController {
    private final AcademicYearRepository repository;

    @GetMapping
    public List<AcademicYear> getAll() { return repository.findAll(); }

    @GetMapping("/active")
    public ResponseEntity<AcademicYear> getActive() {
        return repository.findFirstByActiveTrue().map(ResponseEntity::ok).orElse(ResponseEntity.notFound().build());
    }

    @PostMapping
    public AcademicYear create(@RequestBody AcademicYear year) { return repository.save(year); }

    @PutMapping("/{id}/activate")
    public ResponseEntity<AcademicYear> activate(@PathVariable Long id) {
        return repository.findById(id).map(target -> {
            repository.findAll().forEach(y -> {
                y.setActive(y.getId().equals(id));
                repository.save(y);
            });
            return ResponseEntity.ok(repository.findById(id).orElse(target));
        }).orElse(ResponseEntity.notFound().build());
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        if (!repository.existsById(id)) return ResponseEntity.notFound().build();
        repository.deleteById(id);
        return ResponseEntity.noContent().build();
    }
}
