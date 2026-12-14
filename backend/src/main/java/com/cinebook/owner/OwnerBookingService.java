package com.cinebook.owner;

import com.cinebook.model.BookedSeat;
import com.cinebook.model.Booking;
import com.cinebook.model.BookingStatus;
import com.cinebook.model.User;
import com.cinebook.owner.dto.OwnerBookingDto;
import com.cinebook.repository.BookedSeatRepository;
import com.cinebook.repository.BookingRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.Comparator;
import java.util.List;

@Service
public class OwnerBookingService {

    // Sorts "A2" before "A10" and "B1" after "A10".
    private static final Comparator<String> SEAT_ORDER = Comparator
            .comparing((String s) -> s.substring(0, 1))
            .thenComparingInt(s -> Integer.parseInt(s.substring(1)));

    private final OwnerEventService ownerEventService;
    private final BookingRepository bookingRepository;
    private final BookedSeatRepository bookedSeatRepository;

    public OwnerBookingService(OwnerEventService ownerEventService, BookingRepository bookingRepository,
                               BookedSeatRepository bookedSeatRepository) {
        this.ownerEventService = ownerEventService;
        this.bookingRepository = bookingRepository;
        this.bookedSeatRepository = bookedSeatRepository;
    }

    /** Confirmed bookings of one of the owner's own events (404 if the event is not theirs). */
    @Transactional(readOnly = true)
    public List<OwnerBookingDto> bookingsForEvent(Long eventId, User owner) {
        ownerEventService.getMine(eventId, owner);
        return bookingRepository.findByEventIdAndStatus(eventId, BookingStatus.CONFIRMED).stream()
                .sorted(Comparator.comparing(Booking::getId))
                .map(this::toDto)
                .toList();
    }

    private OwnerBookingDto toDto(Booking booking) {
        List<String> seats = bookedSeatRepository.findByBookingId(booking.getId()).stream()
                .map(BookedSeat::getSeatLabel)
                .sorted(SEAT_ORDER)
                .toList();
        return new OwnerBookingDto(booking.getId(), booking.getUser().getName(), seats, booking.getTotalAmount());
    }
}
