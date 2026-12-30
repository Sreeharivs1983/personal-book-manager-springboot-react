package com.bookmanager.dto;

import com.bookmanager.model.User;
import com.fasterxml.jackson.annotation.JsonProperty;

public record UserResponse(

    @JsonProperty("_id")
    String id,

    String name,

    String email

) {

    public static UserResponse from(User user) {
        return new UserResponse(
            user.getId(),
            user.getName(),
            user.getEmail()
        );
    }
}