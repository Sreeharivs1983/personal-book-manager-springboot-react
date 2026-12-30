package com.bookmanager.service;

import java.util.List;
import java.util.Map;
import java.util.Objects;

import org.bson.types.ObjectId;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import com.bookmanager.dto.BookRequest;
import com.bookmanager.dto.BookResponse;
import com.bookmanager.model.Book;
import com.bookmanager.repository.BookRepository;

@Service
public class BookService {

    private final BookRepository bookRepository;

    public BookService(BookRepository bookRepository) {
        this.bookRepository = bookRepository;
    }

    public Map<String, Object> addBook(
            BookRequest request,
            String userId) {

        Book book = new Book();

        book.setTitle(request.title().trim());
        book.setAuthor(request.author().trim());
        book.setTags(normalizeTags(request.tags()));

        book.setStatus(
            request.status() == null
                ? "Want to Read"
                : request.status()
        );

        book.setUser(new ObjectId(userId));

        Book savedBook = bookRepository.save(book);

        return Map.of(
            "success", true,
            "message", "Book added successfully",
            "book", BookResponse.from(savedBook)
        );
    }

    public Map<String, Object> getBooks(String userId) {

        List<BookResponse> books = bookRepository
            .findByUser(new ObjectId(userId))
            .stream()
            .map(BookResponse::from)
            .toList();

        return Map.of(
            "success", true,
            "count", books.size(),
            "books", books
        );
    }

    public Map<String, Object> updateBook(
            String id,
            BookRequest request,
            String userId) {

        Book book = bookRepository
            .findByIdAndUser(id, new ObjectId(userId))
            .orElseThrow(() -> new ResponseStatusException(
                HttpStatus.NOT_FOUND,
                "Book not found"
            ));

        book.setTitle(request.title().trim());
        book.setAuthor(request.author().trim());

        if (request.tags() != null) {
            book.setTags(normalizeTags(request.tags()));
        }

        if (request.status() != null) {
            book.setStatus(request.status());
        }

        Book updatedBook = bookRepository.save(book);

        return Map.of(
            "success", true,
            "message", "Book updated successfully",
            "book", BookResponse.from(updatedBook)
        );
    }

    public Map<String, Object> deleteBook(
            String id,
            String userId) {

        long deleted = bookRepository.deleteByIdAndUser(
            id,
            new ObjectId(userId)
        );

        if (deleted == 0) {

            throw new ResponseStatusException(
                HttpStatus.NOT_FOUND,
                "Book not found"
            );
        }

        return Map.of(
            "success", true,
            "message", "Book deleted successfully"
        );
    }

    private List<String> normalizeTags(List<String> tags) {

        if (tags == null) {
            return List.of();
        }

        return tags.stream()
            .filter(Objects::nonNull)
            .map(String::trim)
            .filter(tag -> !tag.isEmpty())
            .distinct()
            .toList();
    }
}