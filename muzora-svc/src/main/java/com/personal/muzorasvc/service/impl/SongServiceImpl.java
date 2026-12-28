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
                        "Unakke Nizhalaanen",
                        "Sushin Shyam",
                        "Scene",
                        "Romantic",
                        161,
                        "/images/sample.png",
                        null,
                        "/audio/sample.mp3"
                ),
                new Song(
                        2L,
                        "Jaalakaari",
                        "Sai Abhyankar",
                        "Balti",
                        "Romantic",
                        247,
                        "/images/sample2.png",
                        null,
                        "/audio/sample2.mp3"
                ),
                new Song(
                        3L,
                        "Sunset Lover",
                        "Petit Biscuit",
                        "Presence",
                        "Electronic",
                        237,
                        "https://example.com/sunset.jpg",
                        null,
                        "/audio/sample.mp3"
                )
        );
    }

}
