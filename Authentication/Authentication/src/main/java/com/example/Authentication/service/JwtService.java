package com.example.Authentication.service;

import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.SignatureAlgorithm;
import io.jsonwebtoken.security.Keys;
import org.springframework.stereotype.Service;

import javax.crypto.SecretKey;
import java.util.Date;

@Service
public class JwtService {
//    private final String SECRET = "amanSecretKey12345678901234567890";
    private final SecretKey key = Keys.hmacShaKeyFor(
            "amanSecretKey12345678901234567890aman123".getBytes()
    );

    public String generateToken(String email) {
//        return "aman";
        return Jwts.builder()
                .setSubject(email)
                .setIssuedAt(new Date())
                .setExpiration(new Date(System.currentTimeMillis() + 1000 * 60 * 60)) // 1 hour
                .signWith(key)
                .compact();
    }
}
