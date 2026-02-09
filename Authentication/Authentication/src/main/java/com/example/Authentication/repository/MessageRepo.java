package com.example.Authentication.repository;

import com.example.Authentication.entity.Message;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface MessageRepo extends JpaRepository<Message, Long> {

    // 2 users ke beech chat
    List<Message> findBySenderIdAndReceiverIdOrSenderIdAndReceiverIdOrderByCreatedAtAsc(
            String sender1, String receiver1,
            String sender2, String receiver2
    );

    // kisi ek user ke saare messages
    List<Message> findBySenderIdOrReceiverIdOrderByCreatedAtAsc(
            String senderId, String receiverId
    );

//    // 2 users ke beech chat (sorted by time)
//    List<Message> findBySenderEmailAndReceiverEmailOrSenderEmailAndReceiverEmailOrderByTimeAsc(
//            String sender1, String receiver1,
//            String sender2, String receiver2
//    );
//
//    // kisi ek user ke saare messages
//    List<Message> findBySenderEmailOrReceiverEmailOrderByTimeAsc(
//            String sender, String receiver
//    );

}
