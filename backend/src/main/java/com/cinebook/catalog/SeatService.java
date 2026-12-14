package com.cinebook.catalog;

import com.cinebook.model.BookedSeat;
import com.cinebook.model.Event;
import com.cinebook.repository.BookedSeatRepository;
import com.cinebook.repository.EventRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@RequiredArgsConstructor
public class SeatService {

    private final EventRepository eventRepository;
    private final BookedSeatRepository bookedSeatRepository;

    @Transactional(readOnly = true)
    public SeatMapDto getSeatMap(Long eventId) {
        Event e = eventRepository.findById(eventId)
                .orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "Event not found"));
        List<String> booked = bookedSeatRepository.findByEventId(eventId).stream()
                .map(BookedSeat::getSeatLabel)
                .sorted()
                .toList();
        return new SeatMapDto(e.getRows(), e.getSeatsPerRow(), e.getPrice(), booked);
    }
}