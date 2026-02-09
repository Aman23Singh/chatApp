package com.example.Authentication.controller;

import com.example.Authentication.entity.Message;
import com.example.Authentication.service.MessageService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/auth/messages")   // base path add karo
@CrossOrigin(origins = "http://localhost:5173")
public class MessageController {

    @Autowired
    private MessageService messageService;

    // 1️⃣ send message
    @PostMapping("/send")
    public ResponseEntity<Message> sendMessage(@RequestBody Message message) {
        return ResponseEntity.ok(messageService.sendMessage(message));
    }

    // 2️⃣ chat between two users
    @GetMapping("/chat")
    public ResponseEntity<List<Message>> getChat(
            @RequestParam String user1,
            @RequestParam String user2
    ) {
        return ResponseEntity.ok(messageService.getChat(user1, user2));
    }

    // 3️⃣ logged-in user ke saare messages
    @GetMapping("/my")
    public ResponseEntity<List<Message>> myMessages(
            @RequestParam String email
    ) {
        return ResponseEntity.ok(messageService.getMyMessages(email));
    }


    @DeleteMapping("/{id}")
    public ResponseEntity<?> deleteMessage(@PathVariable Long id) {

        Message deleted = messageService.deleteMessageById(id);

        return ResponseEntity.ok(Map.of(
                "success", true,
                "message", "Message deleted",
                "data", deleted
        ));
    }

}
