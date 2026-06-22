package com.demo.JiraClone.issue;

import com.demo.JiraClone.common.BaseEntity;
import com.demo.JiraClone.project.Project;
import com.demo.JiraClone.user.User;
import jakarta.persistence.*;

@Entity
@Table(name = "issues")
public class Issue extends BaseEntity {

    @Column(nullable = false)
    private String title;

    @Column(columnDefinition = "TEXT")
    private String description;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private IssueStatus status;

    @ManyToOne
    @JoinColumn(name = "project_id")
    private Project project;

    @ManyToOne
    @JoinColumn(name = "assignee_id")
    private User assignee;

    @ManyToOne
    @JoinColumn(name = "reporter_id")
    private User reporter;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private IssuePriority priority;

    public Issue() {
    }

    public Issue(String title, String description, IssueStatus status, Project project, User assignee, User reporter, IssuePriority priority) {
        this.title = title;
        this.description = description;
        this.status = status;
        this.project = project;
        this.assignee = assignee;
        this.reporter = reporter;
        this.priority = priority;
    }

    // Explicit Getters and Setters
    public String getTitle() {
        return title;
    }

    public void setTitle(String title) {
        this.title = title;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public IssueStatus getStatus() {
        return status;
    }

    public void setStatus(IssueStatus status) {
        this.status = status;
    }

    public Project getProject() {
        return project;
    }

    public void setProject(Project project) {
        this.project = project;
    }

    public User getAssignee() {
        return assignee;
    }

    public void setAssignee(User assignee) {
        this.assignee = assignee;
    }

    public User getReporter() {
        return reporter;
    }

    public void setReporter(User reporter) {
        this.reporter = reporter;
    }

    public IssuePriority getPriority() {
        return priority;
    }

    public void setPriority(IssuePriority priority) {
        this.priority = priority;
    }

    // Structural initialization hooks (fluent setters)
    public Issue withTitle(String title) {
        this.title = title;
        return this;
    }

    public Issue withDescription(String description) {
        this.description = description;
        return this;
    }

    public Issue withStatus(IssueStatus status) {
        this.status = status;
        return this;
    }

    public Issue withProject(Project project) {
        this.project = project;
        return this;
    }

    public Issue withAssignee(User assignee) {
        this.assignee = assignee;
        return this;
    }

    public Issue withReporter(User reporter) {
        this.reporter = reporter;
        return this;
    }

    public Issue withPriority(IssuePriority priority) {
        this.priority = priority;
        return this;
    }
}
