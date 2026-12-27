package com.personal.muzorasvc.service.impl;

import com.personal.muzorasvc.model.dtos.Song;
import com.personal.muzorasvc.service.SongService;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class SongServiceImpl implements SongService {

    public List<Song> getListOfSongs() {
        return List.of(
                new Song(
                        1L,
                        "Midnight City",
                        "M83",
                        "Hurry Up, We're Dreaming",
                        "Electronic",
                        244,
                        "https://example.com/midnight.jpg",
                        null
                ),
                new Song(
                        2L,
                        "Blinding Lights",
                        "The Weeknd",
                        "After Hours",
                        "Pop",
                        200,
                        "https://example.com/blinding.jpg",
                        null
                ),
                new Song(
                        3L,
                        "Sunset Lover",
                        "Petit Biscuit",
                        "Presence",
                        "Electronic",
                        237,
                        "https://example.com/sunset.jpg",
                        null
                )
        );
    }

}
