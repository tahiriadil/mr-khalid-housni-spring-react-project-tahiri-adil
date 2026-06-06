package com.bienetre.backend.dto;

import java.time.LocalDate;
import java.time.LocalTime;

public class RendezVousRequest {
    private Long serviceId;
    private LocalDate date;
    private LocalTime heure;

    public Long getServiceId() { return serviceId; }
    public LocalDate getDate() { return date; }
    public LocalTime getHeure() { return heure; }

    public void setServiceId(Long serviceId) { this.serviceId = serviceId; }
    public void setDate(LocalDate date) { this.date = date; }
    public void setHeure(LocalTime heure) { this.heure = heure; }
}