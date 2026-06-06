package com.bienetre.backend.controller;

import com.bienetre.backend.model.Service;
import com.bienetre.backend.service.ServiceService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;
import java.io.IOException;
import java.math.BigDecimal;
import java.nio.file.*;
import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/services")
public class ServiceController {

    @Autowired
    private ServiceService serviceService;

    @Value("${app.upload.dir}")
    private String uploadDir;

    @GetMapping
    public List<Service> getAll() {
        return serviceService.findAll();
    }

    @GetMapping("/{id}")
    public ResponseEntity<?> getById(@PathVariable Long id) {
        return serviceService.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping
    public ResponseEntity<?> create(
            @RequestParam("nom") String nom,
            @RequestParam("description") String description,
            @RequestParam("prix") BigDecimal prix,
            @RequestParam("duree") Integer duree,
            @RequestParam(value = "image", required = false) MultipartFile image) {

        Service service = new Service();
        service.setNom(nom);
        service.setDescription(description);
        service.setPrix(prix);
        service.setDuree(duree);

        if (image != null && !image.isEmpty()) {
            try {
                String filename = UUID.randomUUID() + "_" + image.getOriginalFilename();
                Path path = Paths.get(uploadDir, filename);
                Files.createDirectories(path.getParent());
                Files.copy(image.getInputStream(), path, StandardCopyOption.REPLACE_EXISTING);
                service.setImage("/uploads/services/" + filename);
            } catch (IOException e) {
                return ResponseEntity.internalServerError().body("Erreur upload image");
            }
        }
        return ResponseEntity.ok(serviceService.save(service));
    }
    
    
    @PutMapping("/{id}")
    public ResponseEntity<?> update(
            @PathVariable Long id,
            @RequestParam("nom") String nom,
            @RequestParam("description") String description,
            @RequestParam("prix") BigDecimal prix,
            @RequestParam("duree") Integer duree,
            @RequestParam(value = "image", required = false) MultipartFile image) {

        Service service = serviceService.findById(id)
                .orElseThrow(() -> new RuntimeException("Service non trouvé"));

        service.setNom(nom);
        service.setDescription(description);
        service.setPrix(prix);
        service.setDuree(duree);

        if (image != null && !image.isEmpty()) {
            try {
                String filename = UUID.randomUUID() + "_" + image.getOriginalFilename();
                Path path = Paths.get(uploadDir, filename);
                Files.createDirectories(path.getParent());
                Files.copy(image.getInputStream(), path, StandardCopyOption.REPLACE_EXISTING);
                service.setImage("/uploads/services/" + filename);
            } catch (IOException e) {
                return ResponseEntity.internalServerError().body("Erreur upload image");
            }
        }
        return ResponseEntity.ok(serviceService.save(service));
    }
    

    @DeleteMapping("/{id}")
    public ResponseEntity<?> delete(@PathVariable Long id) {
        serviceService.delete(id);
        return ResponseEntity.ok().build();
    }
}