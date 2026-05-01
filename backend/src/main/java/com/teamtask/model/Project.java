package com.teamtask.model;

import jakarta.persistence.*;
import jakarta.validation.constraints.NotBlank;
import java.util.HashSet;
import java.util.Set;

@Entity
@Table(name = "projects")
public class Project {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @NotBlank
    private String name;

    private String description;

    @ManyToOne
    @JoinColumn(name = "admin_id")
    private User admin;

    @ManyToMany
    @JoinTable(
        name = "project_members",
        joinColumns = @JoinColumn(name = "project_id"),
        inverseJoinColumns = @JoinColumn(name = "user_id")
    )
    private Set<User> members = new HashSet<>();

    public Project() {}

    public Project(Long id, String name, String description, User admin, Set<User> members) {
        this.id = id;
        this.name = name;
        this.description = description;
        this.admin = admin;
        this.members = members;
    }

    public static ProjectBuilder builder() {
        return new ProjectBuilder();
    }

    // Getters and Setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public String getName() { return name; }
    public void setName(String name) { this.name = name; }
    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }
    public User getAdmin() { return admin; }
    public void setAdmin(User admin) { this.admin = admin; }
    public Set<User> getMembers() { return members; }
    public void setMembers(Set<User> members) { this.members = members; }

    public static class ProjectBuilder {
        private Long id;
        private String name;
        private String description;
        private User admin;
        private Set<User> members;

        public ProjectBuilder id(Long id) { this.id = id; return this; }
        public ProjectBuilder name(String name) { this.name = name; return this; }
        public ProjectBuilder description(String description) { this.description = description; return this; }
        public ProjectBuilder admin(User admin) { this.admin = admin; return this; }
        public ProjectBuilder members(Set<User> members) { this.members = members; return this; }
        public Project build() {
            return new Project(id, name, description, admin, members);
        }
    }
}
