package com.bookmanager.controller;

import java.util.Map;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import com.bookmanager.dto.BookRequest;
import com.bookmanager.service.BookService;

import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/books")
public class BookController {

    private final BookService bookService;

    public BookController(BookService bookService) {
        this.bookService = bookService;
    }

    @PostMapping
    public ResponseEntity<Map<String, Object>> addBook(
            @Valid @RequestBody BookRequest request,
            Authentication authentication) {

        return ResponseEntity
            .status(HttpStatus.CREATED)
            .body(bookService.addBook(
                request,
                authentication.getName()
            ));
    }

    @GetMapping
    public ResponseEntity<Map<String, Object>> getBooks(
            Authentication authentication) {

        return ResponseEntity.ok(
            bookService.getBooks(authentication.getName())
        );
    }

    @PutMapping("/{id}")
    public ResponseEntity<Map<String, Object>> updateBook(
            @PathVariable String id,
            @Valid @RequestBody BookRequest request,
            Authentication authentication) {

        return ResponseEntity.ok(
            bookService.updateBook(
                id,
                request,
                authentication.getName()
            )
        );
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Map<String, Object>> deleteBook(
            @PathVariable String id,
            Authentication authentication) {

        return ResponseEntity.ok(
            bookService.deleteBook(
                id,
                authentication.getName()
            )
        );
    }
}