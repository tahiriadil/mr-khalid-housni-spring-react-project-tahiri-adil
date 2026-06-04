package com.bienetre.backend.service;

import com.bienetre.backend.dto.RendezVousRequest;
import com.bienetre.backend.model.RendezVous;
import com.bienetre.backend.model.Service;
import com.bienetre.backend.model.User;
import com.bienetre.backend.repository.RendezVousRepository;
import com.bienetre.backend.repository.ServiceRepository;
import org.springframework.beans.factory.annotation.Autowired;
import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

@org.springframework.stereotype.Service
public class RendezVousService {

    @Autowired
    private RendezVousRepository rdvRepository;

    @Autowired
    private ServiceRepository serviceRepository;

    public List<RendezVous> findByClient(User client) {
        return rdvRepository.findByClient(client);
    }

    public RendezVous create(RendezVousRequest request, User client) {
        if (request.getDate().isBefore(LocalDate.now())) {
            throw new RuntimeException("La date doit être future");
        }
        Service service = serviceRepository.findById(request.getServiceId())
                .orElseThrow(() -> new RuntimeException("Service non trouvé"));
        RendezVous rdv = new RendezVous();
        rdv.setClient(client);
        rdv.setService(service);
        rdv.setDate(request.getDate());
        rdv.setHeure(request.getHeure());
        return rdvRepository.save(rdv);
    }

    public RendezVous update(Long id, RendezVousRequest request, User client) {
        RendezVous rdv = rdvRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("RDV non trouvé"));
        if (!rdv.getClient().getId().equals(client.getId())) {
            throw new RuntimeException("Non autorisé");
        }
        Service service = serviceRepository.findById(request.getServiceId())
                .orElseThrow(() -> new RuntimeException("Service non trouvé"));
        rdv.setService(service);
        rdv.setDate(request.getDate());
        rdv.setHeure(request.getHeure());
        return rdvRepository.save(rdv);
    }

    public void delete(Long id, User client) {
        RendezVous rdv = rdvRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("RDV non trouvé"));
        if (!rdv.getClient().getId().equals(client.getId())) {
            throw new RuntimeException("Non autorisé");
        }
        rdvRepository.delete(rdv);
    }

    public long count() {
        return rdvRepository.count();
    }

    public List<Object[]> countByStatut() {
        return rdvRepository.countByStatut();
    }
}