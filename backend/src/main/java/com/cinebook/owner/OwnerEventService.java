package com.cinebook.owner;

import com.cinebook.model.Event;
import com.cinebook.model.User;
import com.cinebook.common.FileStorageService;
import com.cinebook.owner.dto.EventForm;
import com.cinebook.repository.EventRepository;
import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import java.time.LocalDateTime;
import java.time.format.DateTimeParseException;
import java.util.List;

@Service
public class OwnerEventService {

    private final EventRepository eventRepository;
    private final FileStorageService fileStorageService;

    public OwnerEventService(EventRepository eventRepository, FileStorageService fileStorageService) {
        this.eventRepository = eventRepository;
        this.fileStorageService = fileStorageService;
    }

    public List<Event> listMine(User owner) {
        return eventRepository.findByOwnerId(owner.getId());
    }

    public Event getMine(Long id, User owner) {
        Event event = eventRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Event not found"));
        if (!event.getOwner().getId().equals(owner.getId())) {
            // don't reveal other owners' events
            throw new ResponseStatusException(HttpStatus.NOT_FOUND, "Event not found");
        }
        return event;
    }

    public Event create(EventForm form, User owner) {
        LocalDateTime dateTime = parseDateTime(form.getDateTime());
        Event event = new Event();
        apply(event, form, dateTime);
        event.setImagePath(fileStorageService.saveImage(form.getImage())); // required on create
        event.setOwner(owner);
        return eventRepository.save(event);
    }

    public Event update(Long id, EventForm form, User owner) {
        Event event = getMine(id, owner);
        LocalDateTime dateTime = parseDateTime(form.getDateTime());
        apply(event, form, dateTime);
        if (form.getImage() != null && !form.getImage().isEmpty()) { // image optional on update
            String oldPath = event.getImagePath();
            event.setImagePath(fileStorageService.saveImage(form.getImage()));
            fileStorageService.deleteImage(oldPath);
        }
        return eventRepository.save(event);
    }

    public void delete(Long id, User owner) {
        Event event = getMine(id, owner);
        try {
            eventRepository.delete(event);
            eventRepository.flush();
        } catch (DataIntegrityViolationException e) {
            throw new ResponseStatusException(HttpStatus.CONFLICT, "Event has bookings and cannot be deleted");
        }
        fileStorageService.deleteImage(event.getImagePath());
    }

    private void apply(Event event, EventForm form, LocalDateTime dateTime) {
        event.setTitle(form.getTitle().trim());
        event.setType(form.getType());
        event.setDescription(form.getDescription());
        event.setLanguage(form.getLanguage());
        event.setVenue(form.getVenue().trim());
        event.setDateTime(dateTime);
        event.setPrice(form.getPrice());
        event.setRows(form.getRows());
        event.setSeatsPerRow(form.getSeatsPerRow());
    }

    private LocalDateTime parseDateTime(String value) {
        try {
            return LocalDateTime.parse(value.trim());
        } catch (DateTimeParseException e) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST,
                    "dateTime must look like 2026-12-20T19:30");
        }
    }
}
