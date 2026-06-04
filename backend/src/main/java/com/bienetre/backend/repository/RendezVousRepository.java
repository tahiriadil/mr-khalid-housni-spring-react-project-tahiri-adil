package com.bienetre.backend.repository;

import com.bienetre.backend.model.RendezVous;
import com.bienetre.backend.model.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import java.util.List;
import java.util.Map;

public interface RendezVousRepository extends JpaRepository<RendezVous, Long> {
    List<RendezVous> findByClient(User client);

    @Query("SELECT r.statut, COUNT(r) FROM RendezVous r GROUP BY r.statut")
    List<Object[]> countByStatut();
}