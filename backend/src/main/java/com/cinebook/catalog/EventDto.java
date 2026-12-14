package com.cinebook.catalog;

import com.cinebook.model.Event;
import com.cinebook.model.EventType;

import java.time.LocalDateTime;

public record EventDto(
        Long id,
        String title,
        EventType type,
        String description,
        String language,
        String imagePath,
        String venue,
        LocalDateTime dateTime,
        double price,
        int rows,
        int seatsPerRow,
        String ownerName) {

    public static EventDto from(Event e) {
        return new EventDto(
                e.getId(),
                e.getTitle(),
                e.getType(),
                e.getDescription(),
                e.getLanguage(),
                e.getImagePath(),
                e.getVenue(),
                e.getDateTime(),
                e.getPrice(),
                e.getRows(),
                e.getSeatsPerRow(),
                e.getOwner() != null ? e.getOwner().getName() : null);
    }
}