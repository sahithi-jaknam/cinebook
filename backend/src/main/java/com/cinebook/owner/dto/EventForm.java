package com.cinebook.owner.dto;

import com.cinebook.model.EventType;
import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.PositiveOrZero;
import jakarta.validation.constraints.Size;
import lombok.Getter;
import lombok.Setter;
import org.springframework.web.multipart.MultipartFile;

/**
 * Multipart form fields for creating/updating an event.
 * dateTime is ISO local date-time, e.g. "2026-12-20T19:30" (what <input type="datetime-local"> sends).
 */
@Getter
@Setter
public class EventForm {

    @NotBlank(message = "Title is required")
    @Size(max = 200)
    private String title;

    @NotNull(message = "Type is required (MOVIE, COMEDY_SHOW, OTHER)")
    private EventType type;

    @Size(max = 2000)
    private String description;

    private String language;

    @NotBlank(message = "Venue is required")
    private String venue;

    @NotBlank(message = "Date and time is required")
    private String dateTime;

    @NotNull(message = "Price is required")
    @PositiveOrZero(message = "Price cannot be negative")
    private Double price;

    @NotNull(message = "Rows is required")
    @Min(value = 1, message = "At least 1 row")
    @Max(value = 26, message = "At most 26 rows (A-Z)")
    private Integer rows;

    @NotNull(message = "Seats per row is required")
    @Min(value = 1, message = "At least 1 seat per row")
    @Max(value = 50, message = "At most 50 seats per row")
    private Integer seatsPerRow;

    private MultipartFile image;
}
