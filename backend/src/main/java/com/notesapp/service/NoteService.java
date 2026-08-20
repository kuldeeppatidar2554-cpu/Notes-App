package com.notesapp.service;

import com.notesapp.dto.CreateNoteRequest;
import com.notesapp.dto.UpdateNoteRequest;
import com.notesapp.entity.Note;

import java.util.List;

public interface NoteService {
    Note createNote(CreateNoteRequest request);
    List<Note> getAllNotes();
    Note getNoteById(Long id);
    Note updateNote(Long id, UpdateNoteRequest request);
    void deleteNote(Long id);
    List<Note> searchNotes(String keyword);
}
