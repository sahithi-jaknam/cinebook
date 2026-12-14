package com.cinebook.catalog;

import com.cinebook.model.EventType;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/events")
@RequiredArgsConstructor
public class CatalogController {

    private final CatalogService catalogService;

    @GetMapping
    public List<EventDto> list(@RequestParam(required = false) EventType type,
                               @RequestParam(required = false) String q,
                               @RequestParam(required = false) String language) {
        return catalogService.search(type, q, language);
    }

    @GetMapping("/{id}")
    public EventDto details(@PathVariable Long id) {
        return catalogService.get(id);
    }
}