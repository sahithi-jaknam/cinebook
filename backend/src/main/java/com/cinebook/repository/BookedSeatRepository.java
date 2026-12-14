package com.cinebook.repository;

import com.cinebook.model.BookedSeat;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Collection;
import java.util.List;

public interface BookedSeatRepository extends JpaRepository<BookedSeat, Long> {

    List<BookedSeat> findByEventId(Long eventId);

    List<BookedSeat> findByBookingId(Long bookingId);

    List<BookedSeat> findByEventIdAndSeatLabelIn(Long eventId, Collection<String> seatLabels);

    void deleteByBookingId(Long bookingId);
}