const API_URL = 'http://localhost:8081/api/notes';

// DOM Elements
const notesGrid = document.getElementById('notesGrid');
const searchInput = document.getElementById('searchInput');
const searchBtn = document.getElementById('searchBtn');
const newNoteBtn = document.getElementById('newNoteBtn');
const categoryFilters = document.getElementById('categoryFilters');
const loadingState = document.getElementById('loadingState');
const emptyState = document.getElementById('emptyState');

// Modal Elements
const noteModal = document.getElementById('noteModal');
const noteForm = document.getElementById('noteForm');
const cancelBtn = document.getElementById('cancelBtn');
const modalTitle = document.getElementById('modalTitle');
const noteIdInput = document.getElementById('noteId');
const titleInput = document.getElementById('title');
const categorySelect = document.getElementById('category');
const contentInput = document.getElementById('content');

// State
let currentCategory = 'All';

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    fetchNotes();
    setupEventListeners();
});

// Event Listeners
function setupEventListeners() {
    // New Note
    newNoteBtn.addEventListener('click', () => {
        openModal();
    });

    // Cancel Modal
    cancelBtn.addEventListener('click', closeModal);
    
    // Close modal when clicking outside
    noteModal.addEventListener('click', (e) => {
        if (e.target === noteModal) closeModal();
    });

    // Save Note
    noteForm.addEventListener('submit', handleSaveNote);

    // Search
    searchBtn.addEventListener('click', handleSearch);
    searchInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') handleSearch();
    });
    
    // Reset search on clear
    searchInput.addEventListener('input', (e) => {
        if (e.target.value === '') fetchNotes();
    });

    // Category Filter
    categoryFilters.addEventListener('click', (e) => {
        if (e.target.classList.contains('filter-btn')) {
            // Update active state
            document.querySelectorAll('.filter-btn').forEach(btn => btn.classList.remove('active'));
            e.target.classList.add('active');
            
            // Filter notes
            currentCategory = e.target.dataset.category;
            fetchNotes();
        }
    });
}

// API Calls
async function fetchNotes(keyword = '') {
    showLoading(true);
    let url = API_URL;
    
    if (keyword) {
        url = `${API_URL}/search?keyword=${encodeURIComponent(keyword)}`;
    }
    
    try {
        const response = await fetch(url);
        if (!response.ok) throw new Error('Failed to fetch notes');
        
        const data = await response.json();
        if (data.success) {
            renderNotes(data.data);
        } else {
            showToast(data.message || 'Unable to load notes.', 'error');
        }
    } catch (error) {
        console.error('Error fetching notes:', error);
        showToast('Unable to load notes. Please check if backend is running.', 'error');
        showEmptyState(true);
    } finally {
        showLoading(false);
    }
}

async function handleSaveNote(e) {
    e.preventDefault();
    
    const noteData = {
        title: titleInput.value.trim(),
        category: categorySelect.value,
        content: contentInput.value.trim()
    };
    
    const id = noteIdInput.value;
    const isEdit = !!id;
    const url = isEdit ? `${API_URL}/${id}` : API_URL;
    const method = isEdit ? 'PUT' : 'POST';
    
    try {
        const response = await fetch(url, {
            method: method,
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(noteData)
        });
        
        const data = await response.json();
        
        if (response.ok && data.success) {
            showToast(data.message || (isEdit ? 'Note updated successfully.' : 'Note created successfully.'));
            closeModal();
            fetchNotes(searchInput.value); // Keep current search context if any
        } else {
            // Handle validation errors from backend
            let errorMsg = data.message || 'Failed to save note.';
            if (data.data && typeof data.data === 'object') {
                const fields = Object.values(data.data);
                if (fields.length > 0) errorMsg = fields[0];
            }
            showToast(errorMsg, 'error');
        }
    } catch (error) {
        console.error('Error saving note:', error);
        showToast('Something went wrong.', 'error');
    }
}

async function deleteNote(id) {
    if (!confirm('Are you sure you want to delete this note?')) return;
    
    try {
        const response = await fetch(`${API_URL}/${id}`, {
            method: 'DELETE'
        });
        
        const data = await response.json();
        
        if (response.ok && data.success) {
            showToast(data.message || 'Note deleted successfully.');
            fetchNotes(searchInput.value);
        } else {
            showToast(data.message || 'Failed to delete note.', 'error');
        }
    } catch (error) {
        console.error('Error deleting note:', error);
        showToast('Something went wrong.', 'error');
    }
}

// UI Functions
function renderNotes(notes) {
    notesGrid.innerHTML = '';
    
    // Apply frontend category filtering if not 'All'
    const filteredNotes = currentCategory === 'All' 
        ? notes 
        : notes.filter(n => n.category === currentCategory);
        
    if (filteredNotes.length === 0) {
        showEmptyState(true);
        return;
    }
    
    showEmptyState(false);
    
    // Sort notes by updated date descending
    filteredNotes.sort((a, b) => new Date(b.updatedAt || b.createdAt) - new Date(a.updatedAt || a.createdAt));
    
    filteredNotes.forEach(note => {
        const dateObj = new Date(note.updatedAt || note.createdAt);
        const formattedDate = dateObj.toLocaleDateString(undefined, { 
            year: 'numeric', month: 'short', day: 'numeric',
            hour: '2-digit', minute: '2-digit'
        });
        
        const card = document.createElement('div');
        card.className = 'note-card';
        card.innerHTML = `
            <div class="note-header">
                <h3 class="note-title">${escapeHTML(note.title)}</h3>
                <span class="note-category">${escapeHTML(note.category)}</span>
            </div>
            <div class="note-content">${escapeHTML(note.content)}</div>
            <div class="note-footer">
                <span class="note-date">${formattedDate}</span>
                <div class="note-actions">
                    <button class="btn-icon edit" onclick="editNote(${note.id})" title="Edit Note">✏️ Edit</button>
                    <button class="btn-icon delete" onclick="deleteNote(${note.id})" title="Delete Note">🗑️ Delete</button>
                </div>
            </div>
        `;
        notesGrid.appendChild(card);
    });
}

// Make editNote globally accessible for inline onclick
window.editNote = async function(id) {
    try {
        const response = await fetch(`${API_URL}/${id}`);
        const data = await response.json();
        
        if (response.ok && data.success) {
            openModal(data.data);
        } else {
            showToast(data.message || 'Failed to load note details.', 'error');
        }
    } catch (error) {
        console.error('Error fetching note details:', error);
        showToast('Something went wrong.', 'error');
    }
};

window.deleteNote = deleteNote;

function handleSearch() {
    const keyword = searchInput.value.trim();
    
    // Reset category filter when searching globally
    if (keyword) {
        document.querySelectorAll('.filter-btn').forEach(btn => btn.classList.remove('active'));
        document.querySelector('[data-category="All"]').classList.add('active');
        currentCategory = 'All';
    }
    
    fetchNotes(keyword);
}

function openModal(note = null) {
    if (note) {
        modalTitle.textContent = 'Edit Note';
        noteIdInput.value = note.id;
        titleInput.value = note.title;
        categorySelect.value = note.category;
        contentInput.value = note.content;
    } else {
        modalTitle.textContent = 'Create New Note';
        noteForm.reset();
        noteIdInput.value = '';
    }
    noteModal.classList.remove('hidden');
}

function closeModal() {
    noteModal.classList.add('hidden');
    noteForm.reset();
}

function showLoading(show) {
    loadingState.classList.toggle('hidden', !show);
    if (show) {
        notesGrid.innerHTML = '';
        showEmptyState(false);
    }
}

function showEmptyState(show) {
    emptyState.classList.toggle('hidden', !show);
}

function showToast(message, type = 'success') {
    const container = document.getElementById('toastContainer');
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.textContent = message;
    
    container.appendChild(toast);
    
    // Remove toast after 3 seconds
    setTimeout(() => {
        toast.style.animation = 'slideIn 0.3s ease reverse forwards';
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}

// Basic security helper
function escapeHTML(str) {
    if (!str) return '';
    const div = document.createElement('div');
    div.textContent = str;
    return div.innerHTML;
}
