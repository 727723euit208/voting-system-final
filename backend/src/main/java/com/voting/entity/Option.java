package com.voting.entity;

import jakarta.persistence.*;

@Entity
@Table(name = "options")
public class Option {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    @Column(nullable = false)
    private Long pollId;
    
    @Column(nullable = false)
    private String text;
    
    @Column(nullable = false)
    private Integer voteCount = 0;
    
    public Option() {}
    
    public Option(Long pollId, String text) {
        this.pollId = pollId;
        this.text = text;
    }
    
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    
    public Long getPollId() { return pollId; }
    public void setPollId(Long pollId) { this.pollId = pollId; }
    
    public String getText() { return text; }
    public void setText(String text) { this.text = text; }
    
    public Integer getVoteCount() { return voteCount; }
    public void setVoteCount(Integer voteCount) { this.voteCount = voteCount; }
}