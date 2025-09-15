package com.voting.repository;

import com.voting.entity.Poll;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface PollRepository extends JpaRepository<Poll, Long> {
    List<Poll> findByPrivacy(Poll.Privacy privacy);
    List<Poll> findByCreatorId(Long creatorId);
    List<Poll> findByPrivacyAndStatus(Poll.Privacy privacy, Poll.Status status);
}