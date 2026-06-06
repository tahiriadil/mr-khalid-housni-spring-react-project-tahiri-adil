package com.bienetre.backend.model;

import jakarta.persistence.*;
import java.time.LocalDate;
import java.time.LocalTime;

@Entity
@Table(name = "rendezvous")
public class RendezVous {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne
    @JoinColumn(name = "client_id", nullable = false)
    private User client;

    @ManyToOne
    @JoinColumn(name = "service_id", nullable = false)
    private Service service;

    @Column(nullable = false)
    private LocalDate date;

    @Column(nullable = false)
    private LocalTime heure;

    @Column(nullable = false)
    private String statut = "en_attente";

    // Getters
    public Long getId() { return id; }
    public User getClient() { return client; }
    public Service getService() { return service; }
    public LocalDate getDate() { return date; }
    public LocalTime getHeure() { return heure; }
    public String getStatut() { return statut; }

    // Setters
    public void setId(Long id) { this.id = id; }
    public void setClient(User client) { this.client = client; }
    public void setService(Service service) { this.service = service; }
    public void setDate(LocalDate date) { this.date = date; }
    public void setHeure(LocalTime heure) { this.heure = heure; }
    public void setStatut(String statut) { this.statut = statut; }
}