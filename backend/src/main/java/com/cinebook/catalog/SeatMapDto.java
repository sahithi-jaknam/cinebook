package com.cinebook.catalog;

import java.util.List;

public record SeatMapDto(int rows, int seatsPerRow, double price, List<String> bookedSeats) {
}