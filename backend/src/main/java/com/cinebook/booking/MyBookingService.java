package com.cinebook.booking;

import com.cinebook.catalog.ApiException;
import com.cinebook.model.BookedSeat;
import com.cinebook.model.Booking;
import com.cinebook.model.BookingStatus;
import com.cinebook.model.User;
import com.cinebook.repository.BookedSeatRepository;
import com.cinebook.repository.BookingRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@RequiredArgsConstructor
public class MyBookingService {

    private final BookingRepository bookingRepository;
    private final BookedSeatRepository bookedSeatRepository;

    @Transactional(readOnly = true)
    public List<BookingResponse> myBookings(User user) {
        return bookingRepository.findByUserIdOrderByCreatedAtDesc(user.getId()).stream()
                .map(b -> BookingResponse.of(b, seatLabels(b.getId())))
                .toList();
    }

    @Transactional
    public void cancel(User user, Long bookingId) {
        Booking booking = bookingRepository.findById(bookingId)
                .filter(b -> b.getUser().getId().equals(user.getId()))
                .orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "Booking not found"));
        if (booking.getStatus() == BookingStatus.CANCELLED) {
            throw new ApiException(HttpStatus.CONFLICT, "Booking is already cancelled");
        }
        bookedSeatRepository.deleteByBookingId(bookingId);
        booking.setStatus(BookingStatus.CANCELLED);
        bookingRepository.save(booking);
    }

    private List<String> seatLabels(Long bookingId) {
        return bookedSeatRepository.findByBookingId(bookingId).stream()
                .map(BookedSeat::getSeatLabel)
                .toList();
    }
}