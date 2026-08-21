let selectedFiles = new Map(); // filename -> File object

// File Input Handlers
document.getElementById('fileUpload').addEventListener('change', (e) => {
  addFilesToSelection(e.target.files);
  e.target.value = ''; // Reset input
});

document.getElementById('folderUpload').addEventListener('change', (e) => {
  const resumeFiles = Array.from(e.target.files).filter((file) => {
    const ext = file.name.toLowerCase().split('.').pop();
    return ['pdf', 'docx', 'txt'].includes(ext);
  });
  addFilesToSelection(resumeFiles);
  e.target.value = ''; // Reset input
});

// Add files to the selection
function addFilesToSelection(files) {
  Array.from(files).forEach((file) => {
    selectedFiles.set(file.name, file);
  });
  updateFileList();
}

// Update the file list display
function updateFileList() {
  const fileListUL = document.getElementById('fileListUL');
  const fileCount = document.getElementById('fileCount');

  fileListUL.innerHTML = '';
  fileCount.textContent = selectedFiles.size;

  selectedFiles.forEach((file, filename) => {
    const li = document.createElement('li');
    li.innerHTML = `
      <span>${filename}</span>
      <span class="remove-file" data-filename="${filename}">✕</span>
    `;
    fileListUL.appendChild(li);
  });

  // Add remove handlers
  document.querySelectorAll('.remove-file').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      selectedFiles.delete(e.target.dataset.filename);
      updateFileList();
    });
  });
}

// Submit button handler
document.getElementById('submitBtn').addEventListener('click', async () => {
  if (selectedFiles.size === 0) {
    alert('Please select at least one resume file');
    return;
  }

  const criteria = {
    industry: document.getElementById('industry').value,
    role: document.getElementById('role').value,
    companyBackground: document.getElementById('companyBackground').value,
    yearsOfExperience: document.getElementById('yearsOfExperience').value,
  };

  await evaluateResumes(criteria);
});

// Evaluate resumes via API
async function evaluateResumes(criteria) {
  const submitBtn = document.getElementById('submitBtn');
  const loadingSpinner = document.getElementById('loadingSpinner');
  const resultsSection = document.getElementById('resultsSection');

  // Disable button and show loading
  submitBtn.disabled = true;
  loadingSpinner.style.display = 'flex';
  resultsSection.style.display = 'none';

  try {
    const formData = new FormData();
    formData.append('criteria', JSON.stringify(criteria));

    selectedFiles.forEach((file) => {
      formData.append('resumes', file);
    });

    const response = await fetch('http://localhost:3000/api/evaluate', {
      method: 'POST',
      body: formData,
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.error || 'Failed to evaluate resumes');
    }

    const data = await response.json();
    displayResults(data);
  } catch (error) {
    console.error('Error:', error);
    alert(`Error: ${error.message}`);
  } finally {
    submitBtn.disabled = false;
    loadingSpinner.style.display = 'none';
  }
}

// Display results
function displayResults(data) {
  const resultsSection = document.getElementById('resultsSection');
  const resultsList = document.getElementById('resultsList');

  // Update summary
  document.getElementById('totalCount').textContent = data.summary.total;
  document.getElementById('matchedCount').textContent = data.summary.matched;
  document.getElementById('notMatchedCount').textContent =
    data.summary.notMatched;
  document.getElementById('failedCount').textContent = data.summary.failed;

  // Display results
  resultsList.innerHTML = '';

  // Display successful evaluations
  data.results.forEach((result) => {
    const resultItem = document.createElement('div');
    const matchClass = result.match ? 'match' : 'no-match';
    const badgeText = result.match ? 'Match' : 'No Match';

    resultItem.className = `result-item ${matchClass}`;
    resultItem.innerHTML = `
      <div class="result-header">
        <span class="result-filename">${escapeHtml(result.filename)}</span>
        <span class="result-badge ${matchClass}">${badgeText}</span>
      </div>
      <div class="result-explanation">${escapeHtml(result.explanation)}</div>
    `;
    resultsList.appendChild(resultItem);
  });

  // Display errors
  data.errors.forEach((error) => {
    const resultItem = document.createElement('div');
    resultItem.className = 'result-item error';
    resultItem.innerHTML = `
      <div class="result-header">
        <span class="result-filename">${escapeHtml(error.filename)}</span>
        <span class="result-badge error">Error</span>
      </div>
      <div class="result-error">${escapeHtml(error.error)}</div>
    `;
    resultsList.appendChild(resultItem);
  });

  resultsSection.style.display = 'block';
  resultsSection.scrollIntoView({ behavior: 'smooth' });
}

// Escape HTML to prevent XSS
function escapeHtml(text) {
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}
