package com.teamtask.dto;

import java.util.Set;

public class ProjectRequest {
    private String name;
    private String description;
    private Set<Long> memberIds;

    public ProjectRequest() {}

    public String getName() { return name; }
    public void setName(String name) { this.name = name; }
    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }
    public Set<Long> getMemberIds() { return memberIds; }
    public void setMemberIds(Set<Long> memberIds) { this.memberIds = memberIds; }
}
