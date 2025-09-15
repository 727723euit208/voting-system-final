package com.voting.service;

import com.voting.dto.CreatePollRequest;
import com.voting.dto.VoteRequest;
import com.voting.entity.Option;
import com.voting.entity.Poll;
import com.voting.entity.Vote;
import com.voting.repository.OptionRepository;
import com.voting.repository.PollRepository;
import com.voting.repository.VoteRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@Service
public class PollService {
    
    private final PollRepository pollRepository;
    private final OptionRepository optionRepository;
    private final VoteRepository voteRepository;
    
    public PollService(PollRepository pollRepository, OptionRepository optionRepository, VoteRepository voteRepository) {
        this.pollRepository = pollRepository;
        this.optionRepository = optionRepository;
        this.voteRepository = voteRepository;
    }
    
    @Transactional
    public Poll createPoll(CreatePollRequest request, Long creatorId) {
        Poll poll = new Poll(creatorId, request.getQuestion(), request.getPrivacy());
        poll = pollRepository.save(poll);
        
        for (String optionText : request.getOptions()) {
            Option option = new Option(poll.getId(), optionText);
            optionRepository.save(option);
        }
        
        return poll;
    }
    
    public List<Poll> getPublicPolls() {
        return pollRepository.findByPrivacyAndStatus(Poll.Privacy.PUBLIC, Poll.Status.OPEN);
    }
    
    public Poll getPollById(Long id) {
        return pollRepository.findById(id)
            .orElseThrow(() -> new RuntimeException("Poll not found"));
    }
    
    public List<Option> getPollOptions(Long pollId) {
        return optionRepository.findByPollId(pollId);
    }
    
    @Transactional
    public void vote(Long pollId, VoteRequest request, Long voterId) {
        Poll poll = getPollById(pollId);
        
        if (poll.getStatus() != Poll.Status.OPEN) {
            throw new RuntimeException("Poll is closed");
        }
        
        if (voterId != null && voteRepository.existsByPollIdAndVoterId(pollId, voterId)) {
            throw new RuntimeException("You have already voted in this poll");
        }
        
        Option option = optionRepository.findById(request.getOptionId())
            .orElseThrow(() -> new RuntimeException("Option not found"));
        
        if (!option.getPollId().equals(pollId)) {
            throw new RuntimeException("Option does not belong to this poll");
        }
        
        option.setVoteCount(option.getVoteCount() + 1);
        optionRepository.save(option);
        
        Vote vote = new Vote(pollId, request.getOptionId(), voterId);
        voteRepository.save(vote);
    }
    
    public Map<String, Object> getPollResults(Long pollId) {
        Poll poll = getPollById(pollId);
        List<Option> options = getPollOptions(pollId);
        
        int totalVotes = options.stream().mapToInt(Option::getVoteCount).sum();
        
        Map<String, Object> results = new HashMap<>();
        results.put("poll", poll);
        results.put("options", options);
        results.put("totalVotes", totalVotes);
        
        return results;
    }
    
    public List<Poll> getUserPolls(Long userId) {
        return pollRepository.findByCreatorId(userId);
    }
    
    @Transactional
    public void closePoll(Long pollId, Long userId) {
        Poll poll = getPollById(pollId);
        
        if (!poll.getCreatorId().equals(userId)) {
            throw new RuntimeException("You can only close your own polls");
        }
        
        poll.setStatus(Poll.Status.CLOSED);
        pollRepository.save(poll);
    }
}