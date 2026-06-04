package com.bienetre.backend.controller;

import com.bienetre.backend.service.RendezVousService;
import com.bienetre.backend.service.ServiceService;
import com.bienetre.backend.service.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import java.util.*;

@RestController
@RequestMapping("/api/dashboard")
public class DashboardController {

    @Autowired
    private ServiceService serviceService;

    @Autowired
    private UserService userService;

    @Autowired
    private RendezVousService rdvService;

    @GetMapping
    public Map<String, Object> getDashboard() {
        Map<String, Object> data = new HashMap<>();
        data.put("totalServices", serviceService.count());
        data.put("totalUsers", userService.countUsers());
        data.put("totalRdv", rdvService.count());

        List<Object[]> stats = rdvService.countByStatut();
        List<String> labels = new ArrayList<>();
        List<Long> counts = new ArrayList<>();
        for (Object[] row : stats) {
            labels.add((String) row[0]);
            counts.add((Long) row[1]);
        }
        data.put("labels", labels);
        data.put("data", counts);
        return data;
    }
}