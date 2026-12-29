package com.School.SchoolManagement.entity;

import jakarta.persistence.*;
import lombok.Data;
import java.math.BigDecimal;

@Entity
@Table(name = "transport_routes")
@Data
public class TransportRoute {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String routeName;

    private String vehicleNumber;
    private String driverName;
    private String driverPhone;

    @Column(length = 1000)
    private String stops;

    private BigDecimal monthlyFee;
    private Integer capacity;
    private Boolean active = true;
}
