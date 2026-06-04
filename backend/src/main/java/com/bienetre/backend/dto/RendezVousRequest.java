package com.bienetre.backend.dto;

import lombok.Data;
import java.time.LocalDate;
import java.time.LocalTime;

@Data
public class RendezVousRequest {
    private Long serviceId;
    private LocalDate date;
    private LocalTime heure;
}