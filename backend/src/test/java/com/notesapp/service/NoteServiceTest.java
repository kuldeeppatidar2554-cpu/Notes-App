package com.notesapp.service;

import com.notesapp.dto.CreateNoteRequest;
import com.notesapp.dto.UpdateNoteRequest;
import com.notesapp.entity.Note;
import com.notesapp.repository.NoteRepository;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.MockitoAnnotations;

import java.util.Arrays;
import java.util.List;
import java.util.Optional;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;

class NoteServiceTest {

    @Mock
    private NoteRepository noteRepository;

    @InjectMocks
    private NoteServiceImpl noteService;

    @BeforeEach
    void setUp() {
        MockitoAnnotations.openMocks(this);
    }

    @Test
    void testCreateNote() {
        CreateNoteRequest request = new CreateNoteRequest();
        request.setTitle("Test Title");
        request.setContent("Test Content");
        request.setCategory("Study");

        Note note = new Note();
        note.setId(1L);
        note.setTitle(request.getTitle());

        when(noteRepository.save(any(Note.class))).thenReturn(note);

        Note createdNote = noteService.createNote(request);

        assertNotNull(createdNote);
        assertEquals("Test Title", createdNote.getTitle());
        verify(noteRepository, times(1)).save(any(Note.class));
    }

    @Test
    void testGetAllNotes() {
        when(noteRepository.findAll()).thenReturn(Arrays.asList(new Note(), new Note()));
        List<Note> notes = noteService.getAllNotes();
        assertEquals(2, notes.size());
    }

    @Test
    void testGetNoteById() {
        Note note = new Note();
        note.setId(1L);
        when(noteRepository.findById(1L)).thenReturn(Optional.of(note));

        Note foundNote = noteService.getNoteById(1L);
        assertNotNull(foundNote);
        assertEquals(1L, foundNote.getId());
    }

    @Test
    void testUpdateNote() {
        Note existingNote = new Note();
        existingNote.setId(1L);
        existingNote.setTitle("Old Title");

        UpdateNoteRequest request = new UpdateNoteRequest();
        request.setTitle("New Title");
        request.setContent("New Content");
        request.setCategory("Work");

        when(noteRepository.findById(1L)).thenReturn(Optional.of(existingNote));
        when(noteRepository.save(any(Note.class))).thenAnswer(i -> i.getArguments()[0]);

        Note updatedNote = noteService.updateNote(1L, request);

        assertEquals("New Title", updatedNote.getTitle());
    }

    @Test
    void testDeleteNote() {
        Note existingNote = new Note();
        existingNote.setId(1L);

        when(noteRepository.findById(1L)).thenReturn(Optional.of(existingNote));

        noteService.deleteNote(1L);

        verify(noteRepository, times(1)).delete(existingNote);
    }

    @Test
    void testSearchNotes() {
        when(noteRepository.findByTitleContainingIgnoreCaseOrContentContainingIgnoreCaseOrCategoryContainingIgnoreCase(
                "test", "test", "test")).thenReturn(Arrays.asList(new Note()));

        List<Note> results = noteService.searchNotes("test");
        assertEquals(1, results.size());
    }
}
