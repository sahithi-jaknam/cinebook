package com.cinebook.booking;

import com.cinebook.catalog.ApiException;
import com.cinebook.model.BookedSeat;
import com.cinebook.model.Booking;
import com.cinebook.model.BookingStatus;
import com.cinebook.model.Event;
import com.cinebook.model.User;
import com.cinebook.repository.BookedSeatRepository;
import com.cinebook.repository.BookingRepository;
import com.cinebook.repository.EventRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.LinkedHashSet;
import java.util.List;
import java.util.Set;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class BookingService {

    private static final int MAX_SEATS = 10;

    private final BookingRepository bookingRepository;
    private final BookedSeatRepository bookedSeatRepository;
    private final EventRepository eventRepository;

    @Transactional
    public BookingResponse create(User user, BookingRequest request) {
        if (request == null || request.eventId() == null
                || request.seats() == null || request.seats().isEmpty()) {
            throw new ApiException(HttpStatus.BAD_REQUEST, "eventId and at least one seat are required");
        }
        if (request.seats().size() > MAX_SEATS) {
            throw new ApiException(HttpStatus.BAD_REQUEST,
                    "You can book at most " + MAX_SEATS + " seats at a time");
        }

        Event event = eventRepository.findById(request.eventId())
                .orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "Event not found"));

        // 1. validate and normalise the seat labels
        Set<String> labels = new LinkedHashSet<>();
        for (String raw : request.seats()) {
            String label = raw == null ? "" : raw.trim().toUpperCase();
            if (!isValidSeat(label, event)) {
                throw new ApiException(HttpStatus.BAD_REQUEST, "Invalid seat: " + raw);
            }
            if (!labels.add(label)) {
                throw new ApiException(HttpStatus.BAD_REQUEST, "Seat selected twice: " + label);
            }
        }

        // 2. re-check inside the transaction that none of them is already booked
        List<BookedSeat> taken = bookedSeatRepository.findByEventIdAndSeatLabelIn(event.getId(), labels);
        if (!taken.isEmpty()) {
            String names = taken.stream()
                    .map(BookedSeat::getSeatLabel)
                    .sorted()
                    .collect(Collectors.joining(", "));
            throw new ApiException(HttpStatus.CONFLICT, "Seats already booked: " + names);
        }

        // 3. save the booking and its seats
        Booking booking = new Booking();
        booking.setUser(user);
        booking.setEvent(event);
        booking.setStatus(BookingStatus.CONFIRMED);
        booking.setTotalAmount(labels.size() * event.getPrice());
        Booking saved = bookingRepository.save(booking);

        try {
            for (String label : labels) {
                bookedSeatRepository.save(new BookedSeat(saved, event, label));
            }
            bookedSeatRepository.flush();
        } catch (DataIntegrityViolationException ex) {
            // two people clicked at the same moment: UNIQUE(event_id, seat_label) caught it
            throw new ApiException(HttpStatus.CONFLICT, "Some of those seats were just booked by someone else");
        }

        return BookingResponse.of(saved, List.copyOf(labels));
    }

    private boolean isValidSeat(String label, Event event) {
        if (!label.matches("[A-Z][0-9]{1,3}")) {
            return false;
        }
        int row = label.charAt(0) - 'A';
        int number = Integer.parseInt(label.substring(1));
        return row < event.getRows() && number >= 1 && number <= event.getSeatsPerRow();
    }
}