/**
 * UniNotes - Main JavaScript
 * Handles all page interactions and UI logic
 */

// ==========================================
// PAGE INITIALIZATION
// ==========================================

document.addEventListener('DOMContentLoaded', () => {
  console.log('UniNotes loaded');
  
  // Initialize based on current page
  const currentPage = window.location.pathname.split('/').pop() || 'login.html';
  
  if (currentPage === 'login.html' || currentPage === '') {
    initLoginPage();
  } else if (currentPage === 'home.html') {
    initHomePage();
  } else if (currentPage === 'subject.html') {
    initSubjectPage();
  } else if (currentPage === 'upload.html') {
    initUploadPage();
  } else if (currentPage === 'profile.html') {
    initProfilePage();
  }
  
  // Common initialization
  initNavigation();
});

// ==========================================
// NAVIGATION AND LAYOUT
// ==========================================

function initNavigation() {
  const navLinks = document.querySelectorAll('.navbar-nav a');
  const currentPage = window.location.pathname.split('/').pop() || 'login.html';
  
  navLinks.forEach(link => {
    link.classList.remove('active');
    if (link.pathname === currentPage) {
      link.classList.add('active');
    }
  });

  // Mobile menu toggle (if needed)
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  if (mobileMenuBtn) {
    mobileMenuBtn.addEventListener('click', toggleMobileMenu);
  }
}

function toggleMobileMenu() {
  const navMenu = document.querySelector('.navbar-nav');
  navMenu?.classList.toggle('hidden');
}

// ==========================================
// LOGIN PAGE INITIALIZATION
// ==========================================

function initLoginPage() {
  const loginForm = document.getElementById('loginForm');
  const registerForm = document.getElementById('registerForm');
  const loginToggle = document.getElementById('loginToggle');
  const registerToggle = document.getElementById('registerToggle');

  if (loginToggle) {
    loginToggle.addEventListener('click', (e) => {
      e.preventDefault();
      showLoginForm();
    });
  }

  if (registerToggle) {
    registerToggle.addEventListener('click', (e) => {
      e.preventDefault();
      showRegisterForm();
    });
  }

  if (loginForm) {
    loginForm.addEventListener('submit', handleLoginSubmit);
  }

  if (registerForm) {
    registerForm.addEventListener('submit', handleRegisterSubmit);
  }
}

function showLoginForm() {
  const loginForm = document.getElementById('loginForm');
  const registerForm = document.getElementById('registerForm');
  
  if (loginForm && registerForm) {
    loginForm.classList.remove('hidden');
    registerForm.classList.add('hidden');
  }
}

function showRegisterForm() {
  const loginForm = document.getElementById('loginForm');
  const registerForm = document.getElementById('registerForm');
  
  if (loginForm && registerForm) {
    loginForm.classList.add('hidden');
    registerForm.classList.remove('hidden');
  }
}

function handleLoginSubmit(e) {
  e.preventDefault();
  
  const username = document.getElementById('loginUsername').value.trim();
  const password = document.getElementById('loginPassword').value;

  if (!username || !password) {
    showAlert('Please fill in all fields', 'error');
    return;
  }

  // Frontend only - simulate login
  console.log('Login attempt:', { username });
  showAlert(`Welcome back, ${username}!`, 'success');
  
  // Simulate navigation
  setTimeout(() => {
    window.location.href = 'home.html';
  }, 1000);
}

function handleRegisterSubmit(e) {
  e.preventDefault();
  
  const institution = document.getElementById('registerInstitution').value.trim();
  const studentId = document.getElementById('registerStudentId').value.trim();
  const email = document.getElementById('registerEmail').value.trim();
  const username = document.getElementById('registerUsername').value.trim();
  const password = document.getElementById('registerPassword').value;
  const department = document.getElementById('registerDepartment').value;
  const batch = document.getElementById('registerBatch').value;

  if (!institution || !studentId || !email || !username || !password || !department || !batch) {
    showAlert('Please fill in all fields', 'error');
    return;
  }

  // Basic email validation
  if (!email.includes('@')) {
    showAlert('Please enter a valid email', 'error');
    return;
  }

  // Frontend only - simulate registration
  console.log('Registration attempt:', { username, institution });
  showAlert(`Welcome to UniNotes, ${username}!`, 'success');
  
  // Simulate navigation
  setTimeout(() => {
    window.location.href = 'home.html';
  }, 1000);
}

// ==========================================
// HOME PAGE INITIALIZATION
// ==========================================

function initHomePage() {
  loadNotesData();
  attachNoteCardListeners();
  
  // Sidebar filter
  const sidebarItems = document.querySelectorAll('.sidebar-item');
  sidebarItems.forEach(item => {
    item.addEventListener('click', handleSidebarFilter);
  });

  // Upload button
  const uploadBtn = document.querySelector('.btn-upload');
  if (uploadBtn) {
    uploadBtn.addEventListener('click', () => {
      window.location.href = 'upload.html';
    });
  }
}

function loadNotesData() {
  // Mock data for frontend
  const mockNotes = [
    {
      id: 1,
      title: 'Introduction to Data Structures',
      subject: 'Computer Science',
      author: 'John Smith',
      stars: 42,
      comments: 8,
      emoji: '📚'
    },
    {
      id: 2,
      title: 'Calculus I: Derivatives and Limits',
      subject: 'Mathematics',
      author: 'Sarah Johnson',
      stars: 56,
      comments: 12,
      emoji: '📐'
    },
    {
      id: 3,
      title: 'Organic Chemistry: Reactions',
      subject: 'Chemistry',
      author: 'Mike Wilson',
      stars: 33,
      comments: 5,
      emoji: '⚗️'
    },
    {
      id: 4,
      title: 'Physics II: Electromagnetism',
      subject: 'Physics',
      author: 'Emily Davis',
      stars: 67,
      comments: 15,
      emoji: '⚡'
    },
    {
      id: 5,
      title: 'Web Development: HTML & CSS',
      subject: 'Computer Science',
      author: 'Alex Brown',
      stars: 89,
      comments: 23,
      emoji: '💻'
    },
    {
      id: 6,
      title: 'Linear Algebra Fundamentals',
      subject: 'Mathematics',
      author: 'Chris Lee',
      stars: 45,
      comments: 9,
      emoji: '🧮'
    }
  ];

  renderNotes(mockNotes);
}

function renderNotes(notes) {
  const notesGrid = document.getElementById('notesGrid');
  
  if (!notesGrid) return;

  notesGrid.innerHTML = notes.map(note => `
    <div class="note-card" data-note-id="${note.id}">
      <div class="note-cover">${note.emoji}</div>
      <div class="note-content">
        <h3 class="note-title">${note.title}</h3>
        <span class="note-subject">${note.subject}</span>
        <p class="note-author">by ${note.author}</p>
        <div class="note-footer">
          <div class="note-stats">
            <span class="note-stat">⭐ ${note.stars}</span>
            <span class="note-stat">💬 ${note.comments}</span>
          </div>
        </div>
      </div>
    </div>
  `).join('');

  attachNoteCardListeners();
}

function attachNoteCardListeners() {
  const noteCards = document.querySelectorAll('.note-card');
  noteCards.forEach(card => {
    card.addEventListener('click', () => {
      const noteId = card.dataset.noteId;
      openNoteDetail(noteId);
    });
  });
}

function openNoteDetail(noteId) {
  // Mock note detail
  const noteModal = document.getElementById('noteDetailModal');
  if (noteModal) {
    noteModal.classList.add('open');
    
    // Simulate loading note details
    const noteTitle = noteModal.querySelector('.modal-title');
    const noteBody = noteModal.querySelector('.modal-body');
    
    if (noteTitle && noteBody) {
      noteTitle.textContent = `Note #${noteId}`;
      noteBody.innerHTML = `
        <div class="pdf-placeholder" style="background: linear-gradient(135deg, #6366f1, #8b5cf6); height: 300px; border-radius: 8px; display: flex; align-items: center; justify-content: center; color: white; font-size: 1.25rem; margin-bottom: 1.5rem;">
          📄 PDF Viewer (Placeholder)
        </div>
        <h3 style="margin-bottom: 0.5rem;">Note Details</h3>
        <p style="color: var(--text-secondary); margin-bottom: 1.5rem;">This is a sample note. Download, star, or comment below.</p>
        
        <div style="display: flex; gap: 1rem; margin-bottom: 2rem;">
          <button class="btn btn-primary btn-small">⬇ Download</button>
          <button class="btn btn-secondary btn-small">⭐ Star</button>
          <button class="btn btn-secondary btn-small">🔗 Share</button>
        </div>

        <h4 style="margin-bottom: 1rem; font-weight: 700;">Comments</h4>
        <div class="comment-section" style="display: flex; flex-direction: column; gap: 1rem;">
          <textarea class="form-textarea" placeholder="Add a comment..." style="height: 80px;"></textarea>
          <button class="btn btn-primary btn-small" style="align-self: flex-start;">Post Comment</button>
        </div>

        <div style="margin-top: 2rem; padding-top: 2rem; border-top: 1px solid var(--border-color);">
          <div style="background: var(--bg-tertiary); padding: 1rem; border-radius: 8px; margin-bottom: 1rem;">
            <p><strong>John Smith</strong> • 2 hours ago</p>
            <p style="color: var(--text-secondary); margin-top: 0.5rem;">This is a very helpful note! Thanks for sharing.</p>
          </div>
          <div style="background: var(--bg-tertiary); padding: 1rem; border-radius: 8px;">
            <p><strong>Sarah Johnson</strong> • 5 hours ago</p>
            <p style="color: var(--text-secondary); margin-top: 0.5rem;">Great explanation! Exactly what I needed.</p>
          </div>
        </div>
      `;
    }
  }
}

function handleSidebarFilter(e) {
  const items = document.querySelectorAll('.sidebar-item');
  items.forEach(item => item.classList.remove('active'));
  e.target.classList.add('active');
  
  showAlert(`Filter: ${e.target.textContent}`, 'info');
}

// ==========================================
// SUBJECT PAGE INITIALIZATION
// ==========================================

function initSubjectPage() {
  const subjectItems = document.querySelectorAll('.subject-item');
  subjectItems.forEach(item => {
    item.addEventListener('click', (e) => {
      e.preventDefault();
      const subject = item.textContent;
      filterBySubject(subject);
    });
  });
}

function filterBySubject(subject) {
  showAlert(`Showing notes for: ${subject}`, 'info');
  loadNotesData();
}

function selectSubject(subject) {
  const filterBtns = document.querySelectorAll('.filter-btn');
  filterBtns.forEach(btn => btn.classList.remove('active'));
  const selectedBtn = Array.from(filterBtns).find(btn => 
    btn.textContent.toLowerCase().includes(subject.toLowerCase())
  );
  if (selectedBtn) {
    selectedBtn.classList.add('active');
  }
  showAlert(`Showing notes for: ${subject}`, 'info');
}

function sortNotes(sortType) {
  const sortBtn = 'Sort by ' + sortType + ' applied';
  showAlert(sortBtn, 'info');
  loadNotesData();
}

function filterDifficulty(difficulty) {
  showAlert(`Filtering by ${difficulty} difficulty`, 'info');
  loadNotesData();
}

// ==========================================
// UPLOAD PAGE INITIALIZATION
// ==========================================

function initUploadPage() {
  const uploadForm = document.getElementById('uploadForm');
  const fileUploadZone = document.getElementById('fileUploadZone');
  const fileInput = document.getElementById('uploadFile');

  // Set up drag-and-drop
  if (fileUploadZone && fileInput) {
    fileUploadZone.addEventListener('click', () => fileInput.click());

    fileUploadZone.addEventListener('dragover', (e) => {
      e.preventDefault();
      fileUploadZone.style.borderColor = 'var(--secondary-color)';
      fileUploadZone.style.background = 'rgba(139, 92, 246, 0.1)';
    });

    fileUploadZone.addEventListener('dragleave', () => {
      fileUploadZone.style.borderColor = '';
      fileUploadZone.style.background = '';
    });

    fileUploadZone.addEventListener('drop', (e) => {
      e.preventDefault();
      fileUploadZone.style.borderColor = '';
      fileUploadZone.style.background = '';
      
      const files = e.dataTransfer.files;
      if (files.length > 0) {
        fileInput.files = files;
        showFileInfo(files[0]);
      }
    });

    fileInput.addEventListener('change', (e) => {
      if (e.target.files.length > 0) {
        showFileInfo(e.target.files[0]);
      }
    });
  }

  // Form submission
  if (uploadForm) {
    uploadForm.addEventListener('submit', handleUploadSubmit);
  }

  // Real-time preview updates
  const titleInput = document.getElementById('uploadTitle');
  const subjectSelect = document.getElementById('uploadSubject');
  const descriptionInput = document.getElementById('uploadDescription');

  if (titleInput) {
    titleInput.addEventListener('input', updatePreview);
  }
  if (subjectSelect) {
    subjectSelect.addEventListener('change', updatePreview);
  }
  if (descriptionInput) {
    descriptionInput.addEventListener('input', updatePreview);
  }
}

function handleUploadSubmit(e) {
  e.preventDefault();

  const title = document.getElementById('uploadTitle').value.trim();
  const subject = document.getElementById('uploadSubject').value;
  const description = document.getElementById('uploadDescription').value.trim();
  const fileInput = document.getElementById('uploadFile');

  if (!title || !subject) {
    showAlert('Title and subject are required', 'error');
    return;
  }

  if (!fileInput || fileInput.files.length === 0) {
    showAlert('Please select a PDF file', 'error');
    return;
  }

  const fileName = fileInput.files[0].name;
  console.log('Upload:', { title, subject, description, fileName });
  
  showAlert(`Note "${title}" uploaded successfully! 🎉`, 'success');
  
  // Reset form
  document.getElementById('uploadForm').reset();
  const fileInfo = document.querySelector('.file-info');
  if (fileInfo) {
    fileInfo.style.display = 'none';
  }
  updatePreview();

  // Redirect after 1.5 seconds
  setTimeout(() => {
    window.location.href = 'home.html';
  }, 1500);
}

function showFileInfo(file) {
  const fileUploadZone = document.getElementById('fileUploadZone');
  const fileInfo = fileUploadZone?.nextElementSibling;
  const fileNameSpan = document.getElementById('fileName');

  if (fileInfo && fileNameSpan) {
    fileInfo.style.display = 'flex';
    fileNameSpan.textContent = file.name + ' (' + Math.round(file.size / 1024) + ' KB)';
  }
}

function removeFile() {
  const fileInput = document.getElementById('uploadFile');
  const fileInfo = document.querySelector('.file-info');
  
  if (fileInput) {
    fileInput.value = '';
  }
  if (fileInfo) {
    fileInfo.style.display = 'none';
  }
  showAlert('File removed', 'info');
}

function selectEmoji(emoji) {
  const emojiButtons = document.querySelectorAll('.emoji-btn');
  emojiButtons.forEach(btn => btn.classList.remove('active'));
  
  const selectedBtn = Array.from(emojiButtons).find(btn => btn.textContent === emoji);
  if (selectedBtn) {
    selectedBtn.classList.add('active');
  }

  document.getElementById('uploadEmoji').value = emoji;
  updatePreview();
}

function updatePreview() {
  const titleInput = document.getElementById('uploadTitle');
  const subjectSelect = document.getElementById('uploadSubject');
  const descriptionInput = document.getElementById('uploadDescription');
  const emojiInput = document.getElementById('uploadEmoji');
  const difficultyRadios = document.querySelectorAll('input[name="difficulty"]:checked');

  if (titleInput) {
    const previewTitle = document.getElementById('previewTitle');
    if (previewTitle) {
      previewTitle.textContent = titleInput.value || 'Your note title will appear here';
    }
  }

  if (subjectSelect) {
    const previewSubject = document.getElementById('previewSubject');
    if (previewSubject) {
      previewSubject.textContent = subjectSelect.options[subjectSelect.selectedIndex]?.text || 'Subject';
    }
  }

  if (descriptionInput) {
    const previewDescription = document.getElementById('previewDescription');
    if (previewDescription) {
      previewDescription.innerHTML = descriptionInput.value ? 
        `<p>${escapeHtml(descriptionInput.value.substring(0, 100))}</p>` :
        '<p>Your description will appear here</p>';
    }
  }

  if (emojiInput) {
    const previewCover = document.getElementById('previewCover');
    if (previewCover) {
      previewCover.textContent = emojiInput.value || '📚';
    }
  }

  if (difficultyRadios.length > 0) {
    const previewDifficulty = document.getElementById('previewDifficulty');
    if (previewDifficulty) {
      const difficulty = difficultyRadios[0].value;
      const difficultyEmoji = {
        'beginner': '🟢 Beginner',
        'intermediate': '🟡 Intermediate',
        'advanced': '🔴 Advanced'
      };
      previewDifficulty.textContent = difficultyEmoji[difficulty] || 'Beginner';
    }
  }
}

// ==========================================
// PROFILE PAGE INITIALIZATION
// ==========================================

function initProfilePage() {
  // Load user profile data
  const mockUser = {
    name: 'Sarah Johnson',
    institution: 'MIT',
    department: 'Computer Science',
    batch: '2021-2025',
    uploadedNotes: 24,
    starsReceived: 1200,
    downloads: 5300,
    comments: 342
  };

  const profileName = document.getElementById('profileName');
  const profileInstitution = document.getElementById('profileInstitution');
  const profileDepartment = document.getElementById('profileDepartment');
  const profileBatch = document.getElementById('profileBatch');

  if (profileName) profileName.textContent = mockUser.name;
  if (profileInstitution) profileInstitution.textContent = mockUser.institution;
  if (profileDepartment) profileDepartment.textContent = mockUser.department;
  if (profileBatch) profileBatch.textContent = mockUser.batch;

  loadProfileNotes();
  setupTabSwitching();
}

function setupTabSwitching() {
  const tabButtons = document.querySelectorAll('.tab-btn');
  tabButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const tabName = btn.getAttribute('onclick')?.match(/'([^']+)'/)[1];
      if (tabName) {
        switchTab(tabName);
      }
    });
  });
}

function switchTab(tabName) {
  // Hide all tabs
  const tabContents = document.querySelectorAll('.tab-content');
  tabContents.forEach(tab => tab.classList.remove('active'));

  // Remove active from all buttons
  const tabButtons = document.querySelectorAll('.tab-btn');
  tabButtons.forEach(btn => btn.classList.remove('active'));

  // Show selected tab
  const activeTab = document.getElementById(tabName + 'Tab');
  if (activeTab) {
    activeTab.classList.add('active');
  }

  // Mark corresponding button as active
  const activeBtn = Array.from(tabButtons).find(btn => 
    btn.textContent.toLowerCase().includes(tabName.replace('Tab', '').toLowerCase())
  );
  if (activeBtn) {
    activeBtn.classList.add('active');
  }
}

function editProfile() {
  showAlert('Profile editing coming soon! 🚀', 'info');
}

function loadProfileNotes() {
  const mockUserNotes = [
    {
      id: 1,
      title: 'Advanced JavaScript Patterns',
      subject: 'Computer Science',
      author: 'You',
      stars: 34,
      emoji: '💻'
    },
    {
      id: 2,
      title: 'Database Design Best Practices',
      subject: 'Computer Science',
      author: 'You',
      stars: 28,
      emoji: '🗄️'
    },
    {
      id: 3,
      title: 'System Design Interview Guide',
      subject: 'Computer Science',
      author: 'You',
      stars: 56,
      emoji: '🏗️'
    },
    {
      id: 4,
      title: 'Web Security Fundamentals',
      subject: 'Computer Science',
      author: 'You',
      stars: 42,
      emoji: '🔒'
    },
    {
      id: 5,
      title: 'React Hooks Deep Dive',
      subject: 'Web Development',
      author: 'You',
      stars: 67,
      emoji: '⚛️'
    },
    {
      id: 6,
      title: 'TypeScript Master Class',
      subject: 'Programming',
      author: 'You',
      stars: 78,
      emoji: '📘'
    }
  ];

  const myNotesGrid = document.getElementById('myNotesGrid');
  if (myNotesGrid) {
    myNotesGrid.innerHTML = mockUserNotes.map(note => `
      <div class="note-card" data-note-id="${note.id}">
        <div class="note-cover">${note.emoji}</div>
        <div class="note-content">
          <h3 class="note-title">${note.title}</h3>
          <span class="note-subject">${note.subject}</span>
          <p class="note-author">by ${note.author}</p>
          <div class="note-footer">
            <div class="note-stats">
              <span class="note-stat">⭐ ${note.stars}</span>
            </div>
          </div>
        </div>
      </div>
    `).join('');

    attachNoteCardListeners();
  }

  // Load saved notes
  const savedNotesGrid = document.getElementById('savedNotesGrid');
  if (savedNotesGrid) {
    const savedNotes = mockUserNotes.slice(0, 3);
    savedNotesGrid.innerHTML = savedNotes.map(note => `
      <div class="note-card" data-note-id="${note.id}">
        <div class="note-cover">${note.emoji}</div>
        <div class="note-content">
          <h3 class="note-title">${note.title}</h3>
          <span class="note-subject">${note.subject}</span>
          <p class="note-author">by ${note.author}</p>
          <div class="note-footer">
            <div class="note-stats">
              <span class="note-stat">⭐ ${note.stars}</span>
            </div>
          </div>
        </div>
      </div>
    `).join('');

    attachNoteCardListeners();
  }
}

// ==========================================
// NOTE INTERACTION FUNCTIONS
// ==========================================

function toggleStar(event) {
  event.preventDefault();
  const button = event.currentTarget;
  button.classList.toggle('starred');
  showAlert(button.classList.contains('starred') ? 'Added to stars! ⭐' : 'Removed from stars', 'info');
}

function shareNote(event) {
  event.preventDefault();
  const url = window.location.href;
  showAlert('Note link copied to clipboard! 🔗', 'success');
  console.log('Share note:', url);
}

function addComment(event) {
  event.preventDefault();
  const input = document.getElementById('newComment');
  const comment = input.value.trim();

  if (!comment) {
    showAlert('Please write a comment', 'error');
    return;
  }

  const commentsList = document.getElementById('commentsList');
  const newCommentEl = document.createElement('div');
  newCommentEl.className = 'comment-item';
  newCommentEl.innerHTML = `
    <div class="comment-header">
      <strong>You</strong>
      <span class="comment-time">Just now</span>
    </div>
    <p class="comment-text">${escapeHtml(comment)}</p>
  `;

  if (commentsList) {
    commentsList.prepend(newCommentEl);
  }

  input.value = '';
  showAlert('Comment posted! 💬', 'success');

  // Update comment count
  const commentCount = document.getElementById('commentCount');
  if (commentCount) {
    commentCount.textContent = parseInt(commentCount.textContent || 0) + 1;
  }
}

// ==========================================
// MODAL STYLING
// ==========================================

const style = document.createElement('style');
style.textContent = `
  .alert-container {
    position: fixed;
    top: 20px;
    right: 20px;
    z-index: 2000;
    max-width: 400px;
  }

  .alert {
    background: white;
    padding: 16px 20px;
    border-radius: 8px;
    margin-bottom: 10px;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
    animation: slideInRight 0.3s ease;
  }

  .alert-success {
    border-left: 4px solid #22c55e;
    color: #15803d;
  }

  .alert-error {
    border-left: 4px solid #ef4444;
    color: #b91c1c;
  }

  .alert-info {
    border-left: 4px solid #6366f1;
    color: #4324d6;
  }

  @keyframes slideInRight {
    from {
      opacity: 0;
      transform: translateX(30px);
    }
    to {
      opacity: 1;
      transform: translateX(0);
    }
  }

  @keyframes fadeOut {
    from { opacity: 1; }
    to { opacity: 0; }
  }

  .modal {
    display: none;
    position: fixed;
    z-index: 1000;
    left: 0;
    top: 0;
    width: 100%;
    height: 100%;
    background-color: rgba(0, 0, 0, 0.5);
    animation: fadeIn 0.3s ease;
  }

  .modal.open {
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .modal-overlay {
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
  }

  .comment-item {
    background: var(--bg-tertiary);
    padding: 12px 16px;
    border-radius: 8px;
    margin-bottom: 12px;
  }

  .comment-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 8px;
    font-weight: 600;
  }

  .comment-time {
    font-size: 0.85rem;
    color: var(--text-tertiary);
    font-weight: 400;
  }

  .comment-text {
    margin: 0;
    color: var(--text-primary);
  }
`;
if (document.head) {
  document.head.appendChild(style);
}

// ==========================================
// ALERTS AND NOTIFICATIONS
// ==========================================

function showAlert(message, type = 'info') {
  // Create alert element
  const alertDiv = document.createElement('div');
  alertDiv.className = `alert alert-${type}`;
  alertDiv.textContent = message;

  // Find alert container or create one
  let alertContainer = document.getElementById('alertContainer');
  if (!alertContainer) {
    alertContainer = document.createElement('div');
    alertContainer.id = 'alertContainer';
    alertContainer.style.cssText = 'position: fixed; top: 20px; right: 20px; z-index: 2000; max-width: 400px;';
    document.body.appendChild(alertContainer);
  }

  alertContainer.appendChild(alertDiv);

  // Remove after 3 seconds
  setTimeout(() => {
    alertDiv.style.animation = 'fadeOut 0.3s ease forwards';
    setTimeout(() => alertDiv.remove(), 300);
  }, 3000);
}

function openModal(modalId) {
  const modal = document.getElementById(modalId);
  if (modal) {
    modal.classList.add('open');
  }
}

function closeModal(modalId) {
  const modal = document.getElementById(modalId);
  if (modal) {
    modal.classList.remove('open');
  }
}

// Close modal on close button click and overlay click
document.addEventListener('click', (e) => {
  if (e.target.classList.contains('modal-close')) {
    const modal = e.target.closest('.modal');
    if (modal) {
      modal.classList.remove('open');
    }
  }

  // Close modal on overlay click
  if (e.target.classList.contains('modal') && !e.target.classList.contains('modal-content')) {
    e.target.classList.remove('open');
  }
});

// ==========================================
// FORM VALIDATION UTILITIES
// ==========================================

function validateEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function validatePassword(password) {
  return password.length >= 6;
}

// ==========================================
// UTILITY FUNCTIONS
// ==========================================

function escapeHtml(text) {
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}

function formatDate(date) {
  const options = {
    year: 'numeric',
    month: 'short',
    day: 'numeric'
  };
  return new Date(date).toLocaleDateString('en-US', options);
}

// Export for use in other files if needed
window.UniNotes = {
  showAlert,
  openModal,
  closeModal,
  validateEmail,
  validatePassword,
  escapeHtml,
  formatDate
};

console.log('✓ UniNotes JavaScript loaded');
