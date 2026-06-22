package com.demo.JiraClone.comment;

import com.demo.JiraClone.common.BaseEntity;
import com.demo.JiraClone.issue.Issue;
import com.demo.JiraClone.user.User;
import jakarta.persistence.*;

import java.time.LocalDateTime;

@Entity
@Table(name = "comments")
public class Comment extends BaseEntity {

    @Column(nullable = false, columnDefinition = "TEXT")
    private String content;

    @ManyToOne
    @JoinColumn(name = "issue_id")
    private Issue issue;

    @ManyToOne
    @JoinColumn(name = "author_id")
    private User author;

    public Comment() {
    }

    public Comment(String content, Issue issue, User author) {
        this.content = content;
        this.issue = issue;
        this.author = author;
        this.onCreate(); // Automatic hook
    }

    @PrePersist
    protected void onCreate() {
        if (this.getCreatedAt() == null) {
            this.setCreatedAt(LocalDateTime.now());
        }
        if (this.getUpdatedAt() == null) {
            this.setUpdatedAt(LocalDateTime.now());
        }
    }

    // Explicit Getters and Setters
    public String getContent() {
        return content;
    }

    public void setContent(String content) {
        this.content = content;
    }

    public Issue getIssue() {
        return issue;
    }

    public void setIssue(Issue issue) {
        this.issue = issue;
    }

    public User getAuthor() {
        return author;
    }

    public void setAuthor(User author) {
        this.author = author;
    }

    // Fluent initialization hook with automatic timestamp assignment
    public Comment withContent(String content) {
        this.content = content;
        return this;
    }

    public Comment withIssue(Issue issue) {
        this.issue = issue;
        return this;
    }

    public Comment withAuthor(User author) {
        this.author = author;
        return this;
    }

    public Comment buildWithTimestamp() {
        this.onCreate();
        return this;
    }
}