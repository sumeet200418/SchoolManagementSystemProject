package com.School.SchoolManagement.Controller;

import com.School.SchoolManagement.entity.LeaveRequest;
import com.School.SchoolManagement.repository.LeaveRequestRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/leaves")
@RequiredArgsConstructor
public class LeaveRequestController {
    private final LeaveRequestRepository repository;

    @GetMapping
    public List<LeaveRequest> getAll() { return repository.findAll(); }

    @PostMapping
    public LeaveRequest create(@RequestBody LeaveRequest request) { return repository.save(request); }

    @PutMapping("/{id}/status")
    public ResponseEntity<LeaveRequest> updateStatus(@PathVariable Long id, @RequestBody Map<String, String> body) {
        return repository.findById(id).map(req -> {
            if (body.containsKey("status")) req.setStatus(body.get("status"));
            if (body.containsKey("reviewedBy")) req.setReviewedBy(body.get("reviewedBy"));
            if (body.containsKey("reviewRemarks")) req.setReviewRemarks(body.get("reviewRemarks"));
            return ResponseEntity.ok(repository.save(req));
        }).orElse(ResponseEntity.notFound().build());
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        if (!repository.existsById(id)) return ResponseEntity.notFound().build();
        repository.deleteById(id);
        return ResponseEntity.noContent().build();
    }
}
