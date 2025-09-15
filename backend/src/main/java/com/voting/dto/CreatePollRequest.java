package com.voting.dto;

import com.voting.entity.Poll;
import java.util.List;

public class CreatePollRequest {
    private String question;
    private List<String> options;
    private Poll.Privacy privacy = Poll.Privacy.PUBLIC;
    
    public CreatePollRequest() {}
    
    public CreatePollRequest(String question, List<String> options, Poll.Privacy privacy) {
        this.question = question;
        this.options = options;
        this.privacy = privacy;
    }
    
    public String getQuestion() { return question; }
    public void setQuestion(String question) { this.question = question; }
    
    public List<String> getOptions() { return options; }
    public void setOptions(List<String> options) { this.options = options; }
    
    public Poll.Privacy getPrivacy() { return privacy; }
    public void setPrivacy(Poll.Privacy privacy) { this.privacy = privacy; }
}