package com.School.SchoolManagement.entity;

import jakarta.persistence.*;
import lombok.Data;
import java.math.BigDecimal;
import java.time.LocalDate;

@Entity
@Table(name = "fee_payments")
@Data
public class FeePayment {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private Long studentId;
    private String studentName;
    private Long feeStructureId;
    private String feeName;

    @Column(nullable = false)
    private BigDecimal amountPaid;

    private LocalDate paymentDate;
    private String paymentMode; // CASH, UPI, CARD, BANK_TRANSFER, CHEQUE
    private String receiptNumber;
    private String status; // PAID, PARTIAL, PENDING
    private String remarks;

    @PrePersist
    public void prePersist() {
        if (paymentDate == null) paymentDate = LocalDate.now();
        if (receiptNumber == null || receiptNumber.isBlank()) {
            receiptNumber = "RCP-" + System.currentTimeMillis();
        }
        if (status == null || status.isBlank()) status = "PAID";
    }
}
