package com.School.SchoolManagement.Controller;

import com.School.SchoolManagement.entity.Institute;
import com.School.SchoolManagement.repository.InstituteRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/institutes")
@RequiredArgsConstructor
public class InstituteController {
    private final InstituteRepository repository;

    @GetMapping
    public List<Institute> getAll() { return repository.findAll(); }

    @GetMapping("/active")
    public List<Institute> getActive() { return repository.findByActiveTrue(); }

    @GetMapping("/{id}")
    public ResponseEntity<Institute> getById(@PathVariable Long id) {
        return repository.findById(id).map(ResponseEntity::ok).orElse(ResponseEntity.notFound().build());
    }

    @PostMapping
    public Institute create(@RequestBody Institute institute) { return repository.save(institute); }

    @PutMapping("/{id}")
    public ResponseEntity<Institute> update(@PathVariable Long id, @RequestBody Institute updated) {
        return repository.findById(id).map(existing -> {
            updated.setId(id);
            updated.setCreatedAt(existing.getCreatedAt());
            return ResponseEntity.ok(repository.save(updated));
        }).orElse(ResponseEntity.notFound().build());
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        if (!repository.existsById(id)) return ResponseEntity.notFound().build();
        repository.deleteById(id);
        return ResponseEntity.noContent().build();
    }
}
