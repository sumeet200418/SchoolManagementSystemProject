package com.School.SchoolManagement.Controller;

import com.School.SchoolManagement.entity.FeePayment;
import com.School.SchoolManagement.entity.FeeStructure;
import com.School.SchoolManagement.repository.FeePaymentRepository;
import com.School.SchoolManagement.repository.FeeStructureRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.math.BigDecimal;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/fees")
@RequiredArgsConstructor
public class FeeController {
    private final FeeStructureRepository structureRepo;
    private final FeePaymentRepository paymentRepo;

    @GetMapping("/structures")
    public List<FeeStructure> getStructures() { return structureRepo.findAll(); }

    @PostMapping("/structures")
    public FeeStructure createStructure(@RequestBody FeeStructure s) { return structureRepo.save(s); }

    @DeleteMapping("/structures/{id}")
    public ResponseEntity<Void> deleteStructure(@PathVariable Long id) {
        if (!structureRepo.existsById(id)) return ResponseEntity.notFound().build();
        structureRepo.deleteById(id);
        return ResponseEntity.noContent().build();
    }

    @GetMapping("/payments")
    public List<FeePayment> getPayments() { return paymentRepo.findAll(); }

    @GetMapping("/payments/student/{studentId}")
    public List<FeePayment> getStudentPayments(@PathVariable Long studentId) {
        return paymentRepo.findByStudentId(studentId);
    }

    @PostMapping("/payments")
    public FeePayment recordPayment(@RequestBody FeePayment p) { return paymentRepo.save(p); }

    @DeleteMapping("/payments/{id}")
    public ResponseEntity<Void> deletePayment(@PathVariable Long id) {
        if (!paymentRepo.existsById(id)) return ResponseEntity.notFound().build();
        paymentRepo.deleteById(id);
        return ResponseEntity.noContent().build();
    }

    @GetMapping("/summary")
    public Map<String, Object> getSummary() {
        List<FeePayment> payments = paymentRepo.findAll();
        BigDecimal totalCollected = payments.stream()
            .map(p -> p.getAmountPaid() == null ? BigDecimal.ZERO : p.getAmountPaid())
            .reduce(BigDecimal.ZERO, BigDecimal::add);
        return Map.of(
            "totalStructures", structureRepo.count(),
            "totalPayments", payments.size(),
            "totalCollected", totalCollected
        );
    }
}
