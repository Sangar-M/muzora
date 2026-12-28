package com.personal.muzorasvc.model.dtos;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.Setter;

@AllArgsConstructor
@Getter
@Setter
public class Song {
    private Long id;
    private String title;
    private String artist;
    private String album;
    private String genre;
    private Integer duration; // Duration in seconds
    private String coverImageUrl;
    private String lyrics;
    private String audioUrl; // URL to the audio file
}
