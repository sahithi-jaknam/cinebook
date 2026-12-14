package com.cinebook.model;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.time.LocalDateTime;

@Entity
@Table(name = "events")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class Event {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String title;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private EventType type;

    @Column(length = 2000)
    private String description;

    private String language;

    // e.g. "/uploads/abc.jpg"
    private String imagePath;

    private String venue;

    private LocalDateTime dateTime;

    private double price;

    // "rows" can clash with an SQL keyword, so the DB column is total_rows.
    // The Java field and the JSON key stay "rows".
    @Column(name = "total_rows")
    private int rows;

    private int seatsPerRow;

    @ManyToOne(optional = false)
    @JoinColumn(name = "owner_id")
    private User owner;
}