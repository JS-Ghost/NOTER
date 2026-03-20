/**
 * Home Page JavaScript
 * Handles notes display, upload, comments, and user interactions
 */

const API_URL = 'http://localhost:5000/api';

let currentPage = 1;
let currentSearch = '';
let currentSubjectFilter = '';
let currentNoteId = null;

// Initialize on page load
document.addEventListener('DOMContentLoaded', () => {
  checkAuthentication();
  loadUserData();
  loadNotes();
  loadSubjects();
  attachEventListeners();
});

/**
 * Check if user is authenticated
 */
function checkAuthentication() {
  const token = localStorage.getItem('token');
  if (!token) {
    window.location.href = 'login.html';
  }
}

/**
 * Load user data and display in navbar
 */
function loadUserData() {
  const user = JSON.parse(localStorage.getItem('user'));
  if (user) {
    document.getElementById('username').textContent = user.username;
    document.getElementById('institutionName').textContent = user.institution || 'Unknown';
  }
}

/**
 * Attach all event listeners
 */
function attachEventListeners() {
  // Search
  document.getElementById('searchBtn').addEventListener('click', () => {
    currentSearch = document.getElementById('searchInput').value.trim();
    currentPage = 1;
    loadNotes();
  });

  document.getElementById('searchInput').addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
      currentSearch = e.target.value.trim();
      currentPage = 1;
      loadNotes();
    }
  });

  // Subject filter
  document.getElementById('subjectFilter').addEventListener('change', (e) => {
    currentSubjectFilter = e.target.value;
    currentPage = 1;
    loadNotes();
  });

  // Upload button
  document.getElementById('uploadBtn').addEventListener('click', () => {
    document.getElementById('uploadModal').classList.add('active');
  });

  // Close upload modal
  document.getElementById('closeModal').addEventListener('click', () => {
    document.getElementById('uploadModal').classList.remove('active');
  });

  document.getElementById('cancelUpload').addEventListener('click', () => {
    document.getElementById('uploadModal').classList.remove('active');
  });

  // Upload form
  document.getElementById('uploadForm').addEventListener('submit', handleUpload);

  // File input change
  document.getElementById('uploadFile').addEventListener('change', (e) => {
    if (e.target.files.length > 0) {
      document.getElementById('fileName').textContent = e.target.files[0].name;
    }
  });

  // File drag and drop
  const fileInput = document.getElementById('uploadFile');
  const fileContainer = fileInput.parentElement;

  fileContainer.addEventListener('dragover', (e) => {
    e.preventDefault();
    fileContainer.style.borderColor = 'var(--primary-color)';
    fileContainer.style.background = 'rgba(99, 102, 241, 0.05)';
  });

  fileContainer.addEventListener('dragleave', () => {
    fileContainer.style.borderColor = '';
    fileContainer.style.background = '';
  });

  fileContainer.addEventListener('drop', (e) => {
    e.preventDefault();
    fileContainer.style.borderColor = '';
    fileContainer.style.background = '';
    if (e.dataTransfer.files.length > 0) {
      fileInput.files = e.dataTransfer.files;
      document.getElementById('fileName').textContent = e.dataTransfer.files[0].name;
    }
  });

  // Close note modal
  document.getElementById('closeNoteModal').addEventListener('click', () => {
    document.getElementById('noteModal').classList.remove('active');
  });

  // Comment form
  document.getElementById('commentForm').addEventListener('submit', handleCommentSubmit);

  // Sidebar links
  document.querySelectorAll('.sidebar-link').forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      document.querySelectorAll('.sidebar-link').forEach(l => l.classList.remove('active'));
      link.classList.add('active');
      currentPage = 1;
      loadNotes();
    });
  });

  // User menu
  document.getElementById('profileLink').addEventListener('click', (e) => {
    e.preventDefault();
    showToast('Profile page coming soon!', 'info');
  });

  document.getElementById('myNotesLink').addEventListener('click', (e) => {
    e.preventDefault();
    loadUserNotes();
  });

  document.getElementById('logoutLink').addEventListener('click', (e) => {
    e.preventDefault();
    logout();
  });
}

/**
 * Load subjects for filter
 */
async function loadSubjects() {
  try {
    const token = localStorage.getItem('token');
    const response = await fetch(`${API_URL}/notes/subjects`, {
      headers: { 'Authorization': `Bearer ${token}` },
    });

    if (response.ok) {
      const data = await response.json();
      const select = document.getElementById('subjectFilter');
      data.subjects.forEach(subject => {
        const option = document.createElement('option');
        option.value = subject;
        option.textContent = subject;
        select.appendChild(option);
      });
    }
  } catch (error) {
    console.error('Load subjects error:', error);
  }
}

/**
 * Load notes from API
 */
async function loadNotes() {
  try {
    const token = localStorage.getItem('token');
    let url = `${API_URL}/notes?page=${currentPage}`;

    if (currentSearch) {
      url += `&search=${encodeURIComponent(currentSearch)}`;
    }

    if (currentSubjectFilter) {
      url += `&subject=${encodeURIComponent(currentSubjectFilter)}`;
    }

    const response = await fetch(url, {
      headers: { 'Authorization': `Bearer ${token}` },
    });

    if (response.ok) {
      const data = await response.json();
      renderNotes(data.notes);
      renderPagination(data.pagination);
      document.getElementById('totalNotes').textContent = data.pagination.total;
    } else if (response.status === 401) {
      logout();
    }
  } catch (error) {
    console.error('Load notes error:', error);
    showToast('Failed to load notes', 'error');
  }
}

/**
 * Load user's own notes
 */
async function loadUserNotes() {
  try {
    const user = JSON.parse(localStorage.getItem('user'));
    const token = localStorage.getItem('token');
    const response = await fetch(`${API_URL}/notes/user/${user.id}`, {
      headers: { 'Authorization': `Bearer ${token}` },
    });

    if (response.ok) {
      const data = await response.json();
      document.getElementById('pageTitle').textContent = 'My Notes';
      document.getElementById('pageSubtitle').textContent = 'Notes you have uploaded';
      renderNotes(data.notes);
      renderPagination(data.pagination);
      document.getElementById('myUploads').textContent = data.pagination.total;
    }
  } catch (error) {
    console.error('Load user notes error:', error);
    showToast('Failed to load your notes', 'error');
  }
}

/**
 * Render notes in grid
 */
function renderNotes(notes) {
  const grid = document.getElementById('notesGrid');

  if (notes.length === 0) {
    grid.innerHTML = '<div class="loading">No notes found</div>';
    return;
  }

  grid.innerHTML = notes
    .map(
      note => `
    <div class="note-card" onclick="viewNote('${note.id}')">
      <div class="note-cover">📄</div>
      <div class="note-content">
        <h3 class="note-title">${escapeHtml(note.title)}</h3>
        <span class="note-subject">${escapeHtml(note.subject)}</span>
        <p class="note-author">by ${escapeHtml(note.author.username)}</p>
        <div class="note-footer">
          <div class="note-stats">
            <span>⭐ ${note.stars}</span>
            <span>👁️ ${note.views}</span>
          </div>
          <button class="note-action" onclick="event.stopPropagation(); starNote('${note.id}')">⭐</button>
        </div>
      </div>
    </div>
  `
    )
    .join('');
}

/**
 * Render pagination
 */
function renderPagination(pagination) {
  const paginationDiv = document.getElementById('pagination');

  if (pagination.pages <= 1) {
    paginationDiv.innerHTML = '';
    return;
  }

  let html = '';

  // Previous button
  if (currentPage > 1) {
    html += `<button onclick="changePage(${currentPage - 1})">← Previous</button>`;
  }

  // Page numbers
  for (let i = 1; i <= pagination.pages; i++) {
    if (i === currentPage) {
      html += `<button class="active" disabled>${i}</button>`;
    } else if (i <= 3 || i > pagination.pages - 3 || Math.abs(i - currentPage) <= 1) {
      html += `<button onclick="changePage(${i})">${i}</button>`;
    } else if (i === 4 || i === pagination.pages - 4) {
      html += `<span>...</span>`;
    }
  }

  // Next button
  if (currentPage < pagination.pages) {
    html += `<button onclick="changePage(${currentPage + 1})">Next →</button>`;
  }

  paginationDiv.innerHTML = html;
}

/**
 * Change page
 */
function changePage(page) {
  currentPage = page;
  loadNotes();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

/**
 * View note in detail
 */
async function viewNote(noteId) {
  try {
    const response = await fetch(`${API_URL}/notes/${noteId}`);

    if (response.ok) {
      const data = await response.json();
      const note = data.note;

      document.getElementById('noteTitle').textContent = escapeHtml(note.title);
      document.getElementById('noteSubject').textContent = `Subject: ${escapeHtml(note.subject)}`;
      document.getElementById('noteDescription').textContent = note.description || 'No description';
      document.getElementById('noteAuthor').textContent = `By ${escapeHtml(note.author.name)}`;
      document.getElementById('noteDate').textContent = new Date(note.createdAt).toLocaleDateString();

      document.getElementById('pdfEmbed').src = note.pdfUrl;
      currentNoteId = note.id;

      loadComments(noteId);
      document.getElementById('noteModal').classList.add('active');

      // Star button
      const starBtn = document.getElementById('starBtn');
      starBtn.textContent = `⭐ Star (${note.stars})`;

      // Download button
      document.getElementById('downloadBtn').onclick = () => downloadPDF(note.pdfUrl, note.fileName);

      // Share button
      document.getElementById('shareBtn').onclick = () => sharNote(note);
    }
  } catch (error) {
    console.error('View note error:', error);
    showToast('Failed to load note', 'error');
  }
}

/**
 * Star/unlike a note
 */
async function starNote(noteId) {
  try {
    const token = localStorage.getItem('token');
    const response = await fetch(`${API_URL}/notes/${noteId}/star`, {
      method: 'POST',
      headers: { 'Authorization': `Bearer ${token}` },
    });

    if (response.ok) {
      loadNotes();
      showToast('Note updated', 'success');
    }
  } catch (error) {
    console.error('Star note error:', error);
    showToast('Failed to star note', 'error');
  }
}

/**
 * Download PDF
 */
function downloadPDF(url, filename) {
  const a = document.createElement('a');
  a.href = url;
  a.download = filename || 'note.pdf';
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
}

/**
 * Share note
 */
function sharNote(note) {
  const link = window.location.origin + '/view.html?id=' + note.id;

  if (navigator.share) {
    navigator.share({
      title: note.title,
      text: `Check out this note: ${note.title}`,
      url: link,
    });
  } else {
    // Fallback: copy to clipboard
    navigator.clipboard.writeText(link);
    showToast('Link copied to clipboard', 'success');
  }
}

/**
 * Load comments for a note
 */
async function loadComments(noteId) {
  try {
    const response = await fetch(`${API_URL}/comments/${noteId}`);

    if (response.ok) {
      const data = await response.json();
      renderComments(data.comments);
    }
  } catch (error) {
    console.error('Load comments error:', error);
  }
}

/**
 * Render comments
 */
function renderComments(comments) {
  const commentsList = document.getElementById('commentsList');

  if (comments.length === 0) {
    commentsList.innerHTML = '<p style="color: var(--text-light); text-align: center;">No comments yet</p>';
    return;
  }

  commentsList.innerHTML = comments
    .map(
      comment => `
    <div class="comment-item">
      <div class="comment-author">${escapeHtml(comment.user.name)}</div>
      <div class="comment-text">${escapeHtml(comment.text)}</div>
      <div class="comment-meta">${new Date(comment.createdAt).toLocaleDateString()}</div>
    </div>
  `
    )
    .join('');
}

/**
 * Handle comment submission
 */
async function handleCommentSubmit(e) {
  e.preventDefault();

  const text = document.getElementById('commentText').value.trim();

  if (!text) {
    showToast('Comment cannot be empty', 'warning');
    return;
  }

  try {
    const token = localStorage.getItem('token');
    const response = await fetch(`${API_URL}/comments`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        noteId: currentNoteId,
        text,
      }),
    });

    if (response.ok) {
      document.getElementById('commentText').value = '';
      loadComments(currentNoteId);
      showToast('Comment posted', 'success');
    }
  } catch (error) {
    console.error('Comment submission error:', error);
    showToast('Failed to post comment', 'error');
  }
}

/**
 * Handle file upload
 */
async function handleUpload(e) {
  e.preventDefault();

  const formData = new FormData();
  formData.append('title', document.getElementById('uploadTitle').value);
  formData.append('subject', document.getElementById('uploadSubject').value);
  formData.append('description', document.getElementById('uploadDescription').value);
  formData.append('pdf', document.getElementById('uploadFile').files[0]);

  if (!document.getElementById('uploadFile').files[0]) {
    showToast('Please select a PDF file', 'warning');
    return;
  }

  const submitBtn = document.querySelector('#uploadForm button[type="submit"]');
  submitBtn.classList.add('loading');
  submitBtn.disabled = true;

  try {
    const token = localStorage.getItem('token');
    const response = await fetch(`${API_URL}/notes/upload`, {
      method: 'POST',
      headers: { 'Authorization': `Bearer ${token}` },
      body: formData,
    });

    if (response.ok) {
      document.getElementById('uploadForm').reset();
      document.getElementById('fileName').textContent = '';
      document.getElementById('uploadModal').classList.remove('active');
      loadNotes();
      showToast('Note uploaded successfully', 'success');
    } else {
      const data = await response.json();
      showToast(data.message || 'Upload failed', 'error');
    }
  } catch (error) {
    console.error('Upload error:', error);
    showToast('Failed to upload note', 'error');
  } finally {
    submitBtn.classList.remove('loading');
    submitBtn.disabled = false;
  }
}

/**
 * Logout user
 */
function logout() {
  localStorage.removeItem('token');
  localStorage.removeItem('user');
  window.location.href = 'login.html';
}

/**
 * Show toast notification
 */
function showToast(message, type = 'info') {
  const toast = document.getElementById('toast');
  toast.textContent = message;
  toast.className = `toast ${type} show`;

  setTimeout(() => {
    toast.classList.remove('show');
  }, 3000);
}

/**
 * Escape HTML to prevent XSS
 */
function escapeHtml(text) {
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}
