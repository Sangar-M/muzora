package com.personal.muzorasvc.service;

import com.personal.muzorasvc.model.dtos.Song;
import com.personal.muzorasvc.service.impl.SongServiceImpl;
import org.springframework.stereotype.Service;

import java.util.List;

public interface SongService {

    List<Song> getListOfSongs();
}