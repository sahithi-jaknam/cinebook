package com.cinebook.model;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Entity
@Table(
    name = "booked_seats",
    uniqueConstraints = @UniqueConstraint(
        name = "uk_event_seat",
        columnNames = {"event_id", "seat_label"}
    )
)
@Getter
@Setter
@NoArgsConstructor
public class BookedSeat {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(optional = false)
    @JoinColumn(name = "booking_id")
    private Booking booking;

    @ManyToOne(optional = false)
    @JoinColumn(name = "event_id")
    private Event event;

    @Column(name = "seat_label", nullable = false, length = 10)
    private String seatLabel;

    public BookedSeat(Booking booking, Event event, String seatLabel) {
        this.booking = booking;
        this.event = event;
        this.seatLabel = seatLabel;
    }
}