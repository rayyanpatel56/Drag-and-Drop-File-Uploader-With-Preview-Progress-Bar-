const dropZone = document.getElementById("drop-zone");
const fileInput = document.getElementById("file-input");
const previewImage = document.getElementById("preview-image");
const fileName = document.getElementById("file-name");
const uploadButton = document.getElementById("upload-button");
const progressBar = document.getElementById("progress-bar");
const progressContainer = document.getElementById("progress-container");

let selectedFile = null;

// Open file dialog on click
dropZone.addEventListener("click", () => fileInput.click());

// Handle file input change
fileInput.addEventListener("change", () => {
  if (fileInput.files.length) {
    handleFile(fileInput.files[0]);
  }
});

// Handle drag over
dropZone.addEventListener("dragover", (e) => {
  e.preventDefault();
  dropZone.classList.add("dragover");
});

// Remove dragover style on leave
dropZone.addEventListener("dragleave", () => {
  dropZone.classList.remove("dragover");
});

// Handle drop
dropZone.addEventListener("drop", (e) => {
  e.preventDefault();
  dropZone.classList.remove("dragover");

  const files = e.dataTransfer.files;
  if (files.length) {
    handleFile(files[0]);
  }
});

// Handle and preview the selected file
function handleFile(file) {
  selectedFile = file;
  fileName.textContent = `Selected File: ${file.name}`;
  uploadButton.disabled = false;

  if (file.type.startsWith("image/")) {
    const reader = new FileReader();
    reader.onload = () => {
      previewImage.src = reader.result;
      previewImage.hidden = false;
    };
    reader.readAsDataURL(file);
  } else {
    previewImage.hidden = true;
  }
}

// Simulate upload when button is clicked
uploadButton.addEventListener("click", () => {
  if (!selectedFile) return;

  uploadButton.disabled = true;
  progressContainer.hidden = false;
  progressBar.style.width = "0%";

  let progress = 0;

  const simulateUpload = setInterval(() => {
    progress += 10; // simulate upload progress
    progressBar.style.width = `${progress}%`;

    if (progress >= 100) {
      clearInterval(simulateUpload);

      setTimeout(() => {
        alert("Upload completed successfully!");

        // Reset UI
        progressBar.style.width = "0%";
        progressContainer.hidden = true;
        fileName.textContent = "";
        previewImage.src = "";
        previewImage.hidden = true;
        selectedFile = null;
      }, 300);
    }
  }, 200);
});
