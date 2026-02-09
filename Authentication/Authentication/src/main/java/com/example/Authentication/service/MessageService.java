package com.example.Authentication.service;

import com.example.Authentication.entity.Message;
import com.example.Authentication.repository.MessageRepo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;

@Service
public class MessageService {

    @Autowired
    private MessageRepo messageRepo;

    // 1️⃣ send message
    public Message sendMessage(Message message) {
        // createdAt already @PrePersist se set ho jayega
        return messageRepo.save(message);
    }

    // 2️⃣ chat between two users
    public List<Message> getChat(String user1, String user2) {
        return messageRepo
                .findBySenderIdAndReceiverIdOrSenderIdAndReceiverIdOrderByCreatedAtAsc(
                        user1, user2,
                        user2, user1
                );
    }

    // 3️⃣ all messages of a user
    public List<Message> getMyMessages(String userId) {
        return messageRepo
                .findBySenderIdOrReceiverIdOrderByCreatedAtAsc(userId, userId);
    }


    public Message deleteMessageById(Long id) {
        Message message = messageRepo.findById(id)
                .orElseThrow(() -> new RuntimeException("Message not found"));

        messageRepo.deleteById(id);

        return message; // deleted message return (optional)
    }
}