package com.bookmanager.dto;

import java.util.List;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;

public record BookRequest(

    @NotBlank(message = "Title is required")
    String title,

    @NotBlank(message = "Author is required")
    String author,

    List<String> tags,

    @Pattern(
        regexp = "Want to Read|Reading|Completed",
        message = "Invalid reading status"
    )
    String status

) {}