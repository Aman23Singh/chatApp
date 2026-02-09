package com.example.Authentication.repository;

import com.example.Authentication.entity.Message;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface MessageRepo extends JpaRepository<Message, Long> {

    List<Message> findBySenderIdAndReceiverIdOrSenderIdAndReceiverIdOrderByCreatedAtAsc(
            String sender1, String receiver1,
            String sender2, String receiver2
    );

    List<Message> findBySenderIdOrReceiverIdOrderByCreatedAtAsc(
            String senderId, String receiverId
    );


}
