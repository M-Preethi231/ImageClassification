const dropzone = document.getElementById('dropzone');
const fileInput = document.getElementById('fileInput');
const dropContent = document.getElementById('dropContent');
const previewContainer = document.getElementById('previewContainer');
const imagePreview = document.getElementById('imagePreview');
const scanLine = document.getElementById('scanLine');
const resultsSection = document.getElementById('resultsSection');
const resultsList = document.getElementById('resultsList');
const loading = document.getElementById('loading');

let selectedFile = null;

// Drag & Drop event listeners
dropzone.addEventListener('dragover', (e) => {
    e.preventDefault();
    dropzone.classList.add('dragover');
});

dropzone.addEventListener('dragleave', () => {
    dropzone.classList.remove('dragover');
});

dropzone.addEventListener('drop', (e) => {
    e.preventDefault();
    dropzone.classList.remove('dragover');
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
        handleFile(e.dataTransfer.files[0]);
    }
});

// Click to upload
dropzone.addEventListener('click', () => {
    fileInput.click();
});

fileInput.addEventListener('change', (e) => {
    if (e.target.files && e.target.files[0]) {
        handleFile(e.target.files[0]);
    }
});

function handleFile(file) {
    if (!file.type.startsWith('image/')) {
        alert('Please upload an image file.');
        return;
    }
    selectedFile = file;

    const reader = new FileReader();
    reader.onload = (e) => {
        // Show image preview
        imagePreview.src = e.target.result;
        dropContent.classList.add('hidden');
        previewContainer.classList.remove('hidden');
        
        // Ensure image is fully loaded before classifying
        imagePreview.onload = () => {
            classifyImage(selectedFile);
        }
    };
    reader.readAsDataURL(file);
}

async function classifyImage(file) {
    // Reset and show states
    resultsSection.classList.remove('hidden');
    resultsList.innerHTML = '';
    loading.classList.remove('hidden');
    scanLine.classList.remove('hidden');

    loading.innerHTML = '<div class="loader-spinner"></div> Sending image to Python backend...';

    try {
        // Prepare data
        const formData = new FormData();
        formData.append('file', file);
        
        // Send POST request to Python API
        const response = await fetch('/predict', {
            method: 'POST',
            body: formData
        });
        
        const data = await response.json();
        
        if (!response.ok) {
            throw new Error(data.error || 'Server error occurred');
        }
        
        // Hide loading states
        loading.classList.add('hidden');
        scanLine.classList.add('hidden');
        loading.innerHTML = ''; 
        
        // Display results
        displayResults(data.predictions);
    } catch (error) {
        console.error("Classification error", error);
        loading.innerHTML = "Error classifying image: " + error.message;
        scanLine.classList.add('hidden');
    }
}

function displayResults(predictions) {
    resultsList.innerHTML = '';
    
    predictions.forEach((prediction, index) => {
        // Formating confidence strictly to 2 decimal percentage
        const confidenceStr = (prediction.probability * 100).toFixed(2) + '%';
        const mainName = prediction.className;

        const item = document.createElement('div');
        item.className = 'result-item';
        item.style.animationDelay = `${index * 0.1}s`;
        item.style.animation = `fadeIn 0.5s ease both ${index * 0.1}s`;
        
        item.innerHTML = `
            <span class="result-name">${mainName}</span>
            <span class="result-confidence">${confidenceStr}</span>
        `;
        
        resultsList.appendChild(item);
    });
}
