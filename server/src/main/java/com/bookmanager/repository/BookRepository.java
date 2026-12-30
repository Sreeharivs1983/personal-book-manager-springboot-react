package com.bookmanager.repository;

import java.util.List;
import java.util.Optional;

import org.bson.types.ObjectId;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

import com.bookmanager.model.Book;

@Repository
public interface BookRepository extends MongoRepository<Book, String> {

    List<Book> findByUser(ObjectId user);

    Optional<Book> findByIdAndUser(String id, ObjectId user);

    long deleteByIdAndUser(String id, ObjectId user);
}