package com.example.Authentication.exception;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;

import java.util.Map;

@RestControllerAdvice
public class GlobalExceptionHandler {

    @ExceptionHandler(RuntimeException.class)
    public ResponseEntity<?> handleException(RuntimeException ex) {

        HttpStatus status = HttpStatus.BAD_REQUEST;

        if(ex.getMessage().equals("User not found")) {
            status = HttpStatus.NOT_FOUND;
        }
        else if(ex.getMessage().equals("Invalid password")) {
            status = HttpStatus.UNAUTHORIZED;
        }

        return ResponseEntity.status(status).body(
                Map.of(
                        "success", false,
                        "message", ex.getMessage()
                )
        );
    }
}
