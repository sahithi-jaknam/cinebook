package com.cinebook.booking;

import java.util.List;

public record BookingRequest(Long eventId, List<String> seats) {
}