package com.notesapp.controller;

import com.notesapp.dto.ApiResponse;
import com.notesapp.dto.CreateNoteRequest;
import com.notesapp.dto.UpdateNoteRequest;
import com.notesapp.entity.Note;
import com.notesapp.service.NoteService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/notes")
@CrossOrigin(origins = "*") // Allows local frontend development
public class NoteController {

    private final NoteService noteService;

    @Autowired
    public NoteController(NoteService noteService) {
        this.noteService = noteService;
    }

    @PostMapping
    public ResponseEntity<ApiResponse<Note>> createNote(@Valid @RequestBody CreateNoteRequest request) {
        Note createdNote = noteService.createNote(request);
        return new ResponseEntity<>(new ApiResponse<>(true, "Note created successfully", createdNote), HttpStatus.CREATED);
    }

    @GetMapping
    public ResponseEntity<ApiResponse<List<Note>>> getAllNotes() {
        List<Note> notes = noteService.getAllNotes();
        return ResponseEntity.ok(new ApiResponse<>(true, "Notes fetched successfully", notes));
    }

    @GetMapping("/{id}")
    public ResponseEntity<ApiResponse<Note>> getNoteById(@PathVariable Long id) {
        Note note = noteService.getNoteById(id);
        return ResponseEntity.ok(new ApiResponse<>(true, "Note fetched successfully", note));
    }

    @PutMapping("/{id}")
    public ResponseEntity<ApiResponse<Note>> updateNote(@PathVariable Long id, @Valid @RequestBody UpdateNoteRequest request) {
        Note updatedNote = noteService.updateNote(id, request);
        return ResponseEntity.ok(new ApiResponse<>(true, "Note updated successfully", updatedNote));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<ApiResponse<Object>> deleteNote(@PathVariable Long id) {
        noteService.deleteNote(id);
        return ResponseEntity.ok(new ApiResponse<>(true, "Note deleted successfully", null));
    }

    @GetMapping("/search")
    public ResponseEntity<ApiResponse<List<Note>>> searchNotes(@RequestParam String keyword) {
        List<Note> notes = noteService.searchNotes(keyword);
        return ResponseEntity.ok(new ApiResponse<>(true, "Search completed successfully", notes));
    }
}
