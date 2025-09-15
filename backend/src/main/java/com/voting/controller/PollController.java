package com.voting.controller;

import com.voting.dto.CreatePollRequest;
import com.voting.dto.VoteRequest;
import com.voting.entity.Poll;
import com.voting.service.PollService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.security.SecurityRequirement;
import io.swagger.v3.oas.annotations.tags.Tag;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/polls")
@CrossOrigin(origins = "http://localhost:3000")
@Tag(name = "Polls", description = "Poll management and voting endpoints")
public class PollController {
    
    private final PollService pollService;
    
    public PollController(PollService pollService) {
        this.pollService = pollService;
    }
    
    @PostMapping
    @Operation(summary = "Create new poll", description = "Create a new poll (requires authentication)")
    @SecurityRequirement(name = "Bearer Authentication")
    public ResponseEntity<Poll> createPoll(@RequestBody CreatePollRequest request, Authentication auth) {
        try {
            Long userId = (Long) auth.getDetails();
            Poll poll = pollService.createPoll(request, userId);
            return ResponseEntity.ok(poll);
        } catch (Exception e) {
            return ResponseEntity.badRequest().build();
        }
    }
    
    @GetMapping("/public")
    @Operation(summary = "Get public polls", description = "Retrieve all public polls available for voting")
    public ResponseEntity<List<Poll>> getPublicPolls() {
        List<Poll> polls = pollService.getPublicPolls();
        return ResponseEntity.ok(polls);
    }
    
    @GetMapping("/{id}")
    public ResponseEntity<Poll> getPoll(@PathVariable Long id) {
        try {
            Poll poll = pollService.getPollById(id);
            return ResponseEntity.ok(poll);
        } catch (Exception e) {
            return ResponseEntity.notFound().build();
        }
    }
    
    @PostMapping("/{id}/vote")
    @Operation(summary = "Vote in poll", description = "Cast a vote in the specified poll")
    public ResponseEntity<String> vote(@PathVariable Long id, @RequestBody VoteRequest request, Authentication auth) {
        try {
            Long voterId = auth != null ? (Long) auth.getDetails() : null;
            pollService.vote(id, request, voterId);
            return ResponseEntity.ok("Vote recorded successfully");
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }
    
    @GetMapping("/{id}/results")
    @Operation(summary = "Get poll results", description = "Retrieve real-time results for the specified poll")
    public ResponseEntity<Map<String, Object>> getResults(@PathVariable Long id) {
        try {
            Map<String, Object> results = pollService.getPollResults(id);
            return ResponseEntity.ok(results);
        } catch (Exception e) {
            return ResponseEntity.notFound().build();
        }
    }
    
    @GetMapping("/my")
    @Operation(summary = "Get my polls", description = "Retrieve polls created by the authenticated user")
    @SecurityRequirement(name = "Bearer Authentication")
    public ResponseEntity<List<Poll>> getMyPolls(Authentication auth) {
        Long userId = (Long) auth.getDetails();
        List<Poll> polls = pollService.getUserPolls(userId);
        return ResponseEntity.ok(polls);
    }
    
    @PutMapping("/{id}/close")
    @Operation(summary = "Close poll", description = "Close a poll (only poll creator can close their own polls)")
    @SecurityRequirement(name = "Bearer Authentication")
    public ResponseEntity<String> closePoll(@PathVariable Long id, Authentication auth) {
        try {
            Long userId = (Long) auth.getDetails();
            pollService.closePoll(id, userId);
            return ResponseEntity.ok("Poll closed successfully");
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }
}