package com.bookmanager.dto;

import java.time.Instant;
import java.util.List;

import com.bookmanager.model.Book;
import com.fasterxml.jackson.annotation.JsonProperty;

public record BookResponse(

    @JsonProperty("_id")
    String id,

    String title,

    String author,

    List<String> tags,

    String status,

    Instant createdAt,

    Instant updatedAt

) {

    public static BookResponse from(Book book) {
        return new BookResponse(
            book.getId(),
            book.getTitle(),
            book.getAuthor(),
            book.getTags(),
            book.getStatus(),
            book.getCreatedAt(),
            book.getUpdatedAt()
        );
    }
}