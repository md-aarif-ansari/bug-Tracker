package com.demo.JiraClone.project;

import com.demo.JiraClone.common.BaseEntity;
import com.demo.JiraClone.user.User;
import jakarta.persistence.*;

import java.util.ArrayList;
import java.util.List;

@Entity
@Table(name = "projects")
public class Project extends BaseEntity {

    @Column(nullable = false, unique = true)
    private String name;

    private String description;

    @ManyToOne
    @JoinColumn(name = "owner_id")
    private User owner;

    @ManyToMany(fetch = FetchType.LAZY)
    @JoinTable(
            name = "project_members",
            joinColumns = @JoinColumn(name = "project_id"),
            inverseJoinColumns = @JoinColumn(name = "user_id")
    )
    private List<User> members = new ArrayList<>();

    public Project() {
    }

    public Project(String name, String description, User owner, List<User> members) {
        this.name = name;
        this.description = description;
        this.owner = owner;
        this.members = members != null ? members : new ArrayList<>();
    }

    // Explicit Getters and Setters
    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public User getOwner() {
        return owner;
    }

    public void setOwner(User owner) {
        this.owner = owner;
    }

    public List<User> getMembers() {
        return members;
    }

    public void setMembers(List<User> members) {
        this.members = members != null ? members : new ArrayList<>();
    }

    // Standalone Instantiation Chain (fluent API / builder-like)
    public Project withName(String name) {
        this.name = name;
        return this;
    }

    public Project withDescription(String description) {
        this.description = description;
        return this;
    }

    public Project withOwner(User owner) {
        this.owner = owner;
        return this;
    }

    public Project withMembers(List<User> members) {
        this.members = members != null ? members : new ArrayList<>();
        return this;
    }
}