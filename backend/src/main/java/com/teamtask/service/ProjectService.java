package com.teamtask.service;

import com.teamtask.dto.ProjectRequest;
import com.teamtask.model.Project;
import com.teamtask.model.User;
import com.teamtask.repository.ProjectRepository;
import com.teamtask.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.HashSet;
import java.util.List;
import java.util.Set;
import java.util.stream.Collectors;

@Service
public class ProjectService {
    @Autowired
    ProjectRepository projectRepository;

    @Autowired
    UserRepository userRepository;

    public Project createProject(ProjectRequest request, User admin) {
        Set<User> members = new HashSet<>();
        if (request.getMemberIds() != null) {
            members = request.getMemberIds().stream()
                    .map(id -> userRepository.findById(id).orElseThrow(() -> new RuntimeException("User not found: " + id)))
                    .collect(Collectors.toSet());
        }

        Project project = Project.builder()
                .name(request.getName())
                .description(request.getDescription())
                .admin(admin)
                .members(members)
                .build();

        return projectRepository.save(project);
    }

    public List<Project> getUserProjects(User user) {
        List<Project> adminProjects = projectRepository.findByAdmin(user);
        List<Project> memberProjects = projectRepository.findByMembersContaining(user);
        
        Set<Project> allProjects = new HashSet<>(adminProjects);
        allProjects.addAll(memberProjects);
        
        return allProjects.stream().collect(Collectors.toList());
    }
}
