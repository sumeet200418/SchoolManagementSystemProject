package com.School.SchoolManagement.Controller;

import com.School.SchoolManagement.entity.TransportRoute;
import com.School.SchoolManagement.repository.TransportRouteRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/transport")
@RequiredArgsConstructor
public class TransportRouteController {
    private final TransportRouteRepository repository;

    @GetMapping
    public List<TransportRoute> getAll() { return repository.findAll(); }

    @PostMapping
    public TransportRoute create(@RequestBody TransportRoute route) { return repository.save(route); }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        if (!repository.existsById(id)) return ResponseEntity.notFound().build();
        repository.deleteById(id);
        return ResponseEntity.noContent().build();
    }
}
