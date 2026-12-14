package com.cinebook.catalog;

import com.cinebook.model.Event;
import com.cinebook.model.EventType;
import com.cinebook.repository.EventRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.Comparator;
import java.util.List;

@Service
@RequiredArgsConstructor
public class CatalogService {

    private final EventRepository eventRepository;

    @Transactional(readOnly = true)
    public List<EventDto> search(EventType type, String q, String language) {
        String query = q == null ? "" : q.trim().toLowerCase();
        return eventRepository.findAll().stream()
                .filter(e -> type == null || e.getType() == type)
                .filter(e -> query.isEmpty()
                        || (e.getTitle() != null && e.getTitle().toLowerCase().contains(query)))
                .filter(e -> language == null || language.isBlank()
                        || language.equalsIgnoreCase(e.getLanguage()))
                .sorted(Comparator.comparing(Event::getDateTime,
                        Comparator.nullsLast(Comparator.naturalOrder())))
                .map(EventDto::from)
                .toList();
    }

    @Transactional(readOnly = true)
    public EventDto get(Long id) {
        Event e = eventRepository.findById(id)
                .orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "Event not found"));
        return EventDto.from(e);
    }
}