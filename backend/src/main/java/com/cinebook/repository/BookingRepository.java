package com.cinebook.repository;

import com.cinebook.model.Booking;
import com.cinebook.model.BookingStatus;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface BookingRepository extends JpaRepository<Booking, Long> {

    List<Booking> findByUserIdOrderByCreatedAtDesc(Long userId);

    List<Booking> findByEventIdAndStatus(Long eventId, BookingStatus status);
}