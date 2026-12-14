package com.cinebook.owner.dto;

import java.util.List;

/** One confirmed booking for an owner's event. */
public record OwnerBookingDto(Long bookingId, String userName, List<String> seats, double totalAmount) {
}
