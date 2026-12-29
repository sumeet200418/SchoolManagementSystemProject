package com.School.SchoolManagement.Controller;

import com.School.SchoolManagement.entity.Notice;
import com.School.SchoolManagement.repository.NoticeRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/notices")
@RequiredArgsConstructor
public class NoticeController {
    private final NoticeRepository repository;

    @GetMapping
    public List<Notice> getAll() { return repository.findAll(); }

    @GetMapping("/active")
    public List<Notice> getActive() { return repository.findByActiveTrueOrderByPublishDateDesc(); }

    @PostMapping
    public Notice create(@RequestBody Notice notice) { return repository.save(notice); }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        if (!repository.existsById(id)) return ResponseEntity.notFound().build();
        repository.deleteById(id);
        return ResponseEntity.noContent().build();
    }
}
