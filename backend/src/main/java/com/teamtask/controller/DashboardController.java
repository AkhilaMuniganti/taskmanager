package com.teamtask.controller;

import com.teamtask.dto.DashboardStats;
import com.teamtask.model.Task;
import com.teamtask.model.TaskStatus;
import com.teamtask.model.User;
import com.teamtask.repository.TaskRepository;
import com.teamtask.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.time.LocalDate;
import java.util.List;

@RestController
@RequestMapping("/api/dashboard")
public class DashboardController {
    @Autowired
    TaskRepository taskRepository;

    @Autowired
    UserRepository userRepository;

    @GetMapping("/stats")
    public ResponseEntity<java.util.Map<String, Object>> getStats() {
        String username = SecurityContextHolder.getContext().getAuthentication().getName();
        User user = userRepository.findByUsername(username).get();

        boolean isAdmin = user.getRole().name().equals("ROLE_ADMIN");
        List<Task> tasks;
        
        if (isAdmin) {
            tasks = taskRepository.findAll();
        } else {
            tasks = taskRepository.findByAssignedUser(user);
        }
        
        long total = tasks.size();
        long completed = tasks.stream().filter(t -> t.getStatus() == TaskStatus.COMPLETED).count();
        long pending = tasks.stream().filter(t -> t.getStatus() != TaskStatus.COMPLETED).count();
        long overdue = tasks.stream().filter(t -> t.getStatus() != TaskStatus.COMPLETED && t.getDueDate() != null && t.getDueDate().isBefore(LocalDate.now())).count();

        java.util.List<Task> latestTasks = tasks.stream()
                .sorted(java.util.Comparator.comparing(Task::getId).reversed())
                .limit(5)
                .collect(java.util.stream.Collectors.toList());

        java.util.Map<String, Object> response = new java.util.HashMap<>();
        response.put("stats", new DashboardStats(total, completed, pending, overdue));
        response.put("latestTasks", latestTasks);

        return ResponseEntity.ok(response);
    }
}
