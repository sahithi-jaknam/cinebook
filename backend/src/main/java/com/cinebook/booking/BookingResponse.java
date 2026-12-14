package com.cinebook.booking;

import com.cinebook.catalog.EventDto;
import com.cinebook.model.Booking;
import com.cinebook.model.BookingStatus;

import java.time.LocalDateTime;
import java.util.Comparator;
import java.util.List;

public record BookingResponse(
        Long id,
        EventDto event,
        List<String> seats,
        double totalAmount,
        BookingStatus status,
        LocalDateTime createdAt) {

    public static BookingResponse of(Booking b, List<String> seats) {
        List<String> sorted = seats.stream()
                .sorted(Comparator.comparing((String s) -> s.charAt(0))
                        .thenComparingInt(s -> Integer.parseInt(s.substring(1))))
                .toList();
        return new BookingResponse(
                b.getId(),
                EventDto.from(b.getEvent()),
                sorted,
                b.getTotalAmount(),
                b.getStatus(),
                b.getCreatedAt());
    }
}