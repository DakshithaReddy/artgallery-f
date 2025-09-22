package com.klu.controller;

import com.klu.model.Artwork;
import com.klu.service.ArtworkService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/artworks")
public class ArtworkController {

    @Autowired
    private ArtworkService artworkService;

    @GetMapping
    public List<Artwork> getAllArtworks() {
        return artworkService.getAllArtworks();
    }

    @PostMapping
    public Artwork addArtwork(@RequestBody Artwork artwork) {
        return artworkService.saveArtwork(artwork);
    }
}
