package com.example.Authentication.controller;

import com.example.Authentication.entity.Message;
import com.example.Authentication.service.MessageService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.messaging.handler.annotation.MessageMapping;
import org.springframework.messaging.handler.annotation.SendTo;
import org.springframework.stereotype.Controller;

@Controller
public class MessageSocketController {

    @Autowired
    private MessageService messageService;

    // frontend → /app/chat.send
    @MessageMapping("/chat.send")
    @SendTo("/topic/messages")
    public Message sendMessage(Message message) {

        // DB me save (tumhara existing service)
        Message saved = messageService.sendMessage(message);

        // saved message (with id + createdAt) broadcast
        return saved;
    }
}