package com.teamtask.controller;

import com.teamtask.dto.ProjectRequest;
import com.teamtask.model.Project;
import com.teamtask.model.User;
import com.teamtask.repository.UserRepository;
import com.teamtask.service.ProjectService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/projects")
public class ProjectController {
    @Autowired
    ProjectService projectService;

    @Autowired
    UserRepository userRepository;

    @PostMapping
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<?> createProject(@RequestBody ProjectRequest request) {
        String username = SecurityContextHolder.getContext().getAuthentication().getName();
        User admin = userRepository.findByUsername(username).get();
        return ResponseEntity.ok(projectService.createProject(request, admin));
    }

    @GetMapping
    public ResponseEntity<List<Project>> getMyProjects() {
        String username = SecurityContextHolder.getContext().getAuthentication().getName();
        User user = userRepository.findByUsername(username).get();
        return ResponseEntity.ok(projectService.getUserProjects(user));
    }
}
