package com.bienetre.backend.controller;

import com.bienetre.backend.dto.RendezVousRequest;
import com.bienetre.backend.model.RendezVous;
import com.bienetre.backend.model.User;
import com.bienetre.backend.repository.UserRepository;
import com.bienetre.backend.service.RendezVousService;
import jakarta.servlet.http.HttpSession;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/rendezvous")
public class RendezVousController {

    @Autowired
    private RendezVousService rdvService;

    @Autowired
    private UserRepository userRepository;

    private User getCurrentUser(HttpSession session) {
        Long userId = (Long) session.getAttribute("userId");
        if (userId == null) return null;
        return userRepository.findById(userId).orElse(null);
    }

    @GetMapping
    public ResponseEntity<?> getMyRdv(HttpSession session) {
        User user = getCurrentUser(session);
        if (user == null) return ResponseEntity.status(401).body(Map.of("error", "Non connecté"));
        List<RendezVous> list = rdvService.findByClient(user);
        return ResponseEntity.ok(list);
    }

    @PostMapping
    public ResponseEntity<?> create(@RequestBody RendezVousRequest request, HttpSession session) {
        User user = getCurrentUser(session);
        if (user == null) return ResponseEntity.status(401).body(Map.of("error", "Non connecté"));
        try {
            RendezVous rdv = rdvService.create(request, user);
            return ResponseEntity.ok(rdv);
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        }
    }

    @PutMapping("/{id}")
    public ResponseEntity<?> update(@PathVariable Long id,
                                     @RequestBody RendezVousRequest request,
                                     HttpSession session) {
        User user = getCurrentUser(session);
        if (user == null) return ResponseEntity.status(401).body(Map.of("error", "Non connecté"));
        try {
            RendezVous rdv = rdvService.update(id, request, user);
            return ResponseEntity.ok(rdv);
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        }
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<?> delete(@PathVariable Long id, HttpSession session) {
        User user = getCurrentUser(session);
        if (user == null) return ResponseEntity.status(401).body(Map.of("error", "Non connecté"));
        try {
            rdvService.delete(id, user);
            return ResponseEntity.ok(Map.of("message", "Supprimé"));
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        }
    }
}