package com.School.SchoolManagement.entity;

import jakarta.persistence.*;
import lombok.Data;
import java.time.LocalDateTime;

@Entity
@Table(name = "institutes")
@Data
public class Institute {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String name;

    @Column(unique = true, nullable = false)
    private String code;

    private String boardType; // CBSE, ICSE, STATE, IB
    private String address;
    private String city;
    private String state;
    private String email;
    private String phone;
    private String website;
    private String logoUrl;
    private String principalName;
    private Integer establishedYear;
    private Boolean active = true;
    private LocalDateTime createdAt;

    @PrePersist
    public void prePersist() {
        createdAt = LocalDateTime.now();
    }
}
