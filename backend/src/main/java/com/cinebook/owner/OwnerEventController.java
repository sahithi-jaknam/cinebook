package com.cinebook.owner;

import com.cinebook.common.CurrentUser;
import com.cinebook.model.Event;
import com.cinebook.owner.dto.EventForm;
import com.cinebook.owner.dto.OwnerBookingDto;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.ModelAttribute;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

/** Owner-only (see SecurityConfig): each owner manages only their own events. */
@RestController
@RequestMapping("/api/owner/events")
public class OwnerEventController {

    private final OwnerEventService ownerEventService;
    private final OwnerBookingService ownerBookingService;
    private final CurrentUser currentUser;

    public OwnerEventController(OwnerEventService ownerEventService, OwnerBookingService ownerBookingService,
                                CurrentUser currentUser) {
        this.ownerEventService = ownerEventService;
        this.ownerBookingService = ownerBookingService;
        this.currentUser = currentUser;
    }

    @PostMapping(consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    @ResponseStatus(HttpStatus.CREATED)
    public Event create(@Valid @ModelAttribute EventForm form) {
        return ownerEventService.create(form, currentUser.get());
    }

    @GetMapping
    public List<Event> listMine() {
        return ownerEventService.listMine(currentUser.get());
    }

    @GetMapping("/{id}")
    public Event getMine(@PathVariable Long id) {
        return ownerEventService.getMine(id, currentUser.get());
    }

    @PutMapping(path = "/{id}", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public Event update(@PathVariable Long id, @Valid @ModelAttribute EventForm form) {
        return ownerEventService.update(id, form, currentUser.get());
    }

    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void delete(@PathVariable Long id) {
        ownerEventService.delete(id, currentUser.get());
    }

    /** List of {bookingId, userName, seats[], totalAmount} for confirmed bookings of my event. */
    @GetMapping("/{id}/bookings")
    public List<OwnerBookingDto> bookings(@PathVariable Long id) {
        return ownerBookingService.bookingsForEvent(id, currentUser.get());
    }
}
