package com.personal.muzorasvc.controller;

import com.personal.muzorasvc.model.dtos.Song;
import com.personal.muzorasvc.service.SongService;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@CrossOrigin(origins = "http://localhost:4200")
@RequestMapping("/api/songs")
public class SongController {

    private final SongService songService;

    // Constructor injection
    public SongController(SongService songService) {
        this.songService = songService;
    }

    @GetMapping("/list")
    public List<Song> getListOfSongs() {
        return songService.getListOfSongs();
    }
}
