package com.cinebook.booking;

import com.cinebook.common.CurrentUser;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/bookings")
@RequiredArgsConstructor
public class MyBookingsController {

    private final MyBookingService myBookingService;
    private final CurrentUser currentUser;

    @GetMapping("/my")
    public List<BookingResponse> mine() {
        return myBookingService.myBookings(currentUser.get());
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> cancel(@PathVariable Long id) {
        myBookingService.cancel(currentUser.get(), id);
        return ResponseEntity.noContent().build();
    }
}