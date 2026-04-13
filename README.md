# Stellar Vision AI - Universal Image Classifier

A blazing-fast, client-side web application for real-time image classification built using **TensorFlow.js** and the pre-trained **MobileNet** Convolutional Neural Network (CNN).

## 🚀 Overview

Stellar Vision AI allows users to upload any image and instantly identify its contents. Utilizing on-device machine learning, the app processes images securely within the user's browser without needing a backend server—ensuring complete privacy and split-second inference times.

## ✨ Features

- **Universal Recognition:** Leverages the MobileNet model trained on ImageNet to identify 1000+ categories of objects, animals, everyday items, and more across the universe.
- **Client-Side Processing (Zero-Latency):** 100% of the computation is executed in the browser using the client's GPU/CPU via WebGL through TensorFlow.js.
- **Premium UI/UX:** Features a sleek dark mode, glassmorphism design, smooth CSS animations, and a laser scanning effect to dynamically mimic network processing.
- **Privacy First:** Since there is no backend API, uploaded images never leave the user's device. No servers, no data logging—just pure local AI.

## 🛠️ Technology Stack

- **HTML5 & CSS3:** Semantic structure with a modern, responsive, and animated user interface.
- **Vanilla JavaScript:** DOM manipulation, file handling, and application logic.
- **TensorFlow.js (`@tensorflow/tfjs`):** Web-based ML inference engine.
- **MobileNet (`@tensorflow-models/mobilenet`):** Pre-trained CNN model optimized for web speed and accuracy.

## ⚡ Getting Started

Running the application is incredibly easy because it requires no installation, build steps, or local server environment.

1. **Clone the repository:**
   ```bash
   git clone https://github.com/your-username/image-classification-ai.git
   ```
2. **Navigate to the directory:**
   ```bash
   cd image-classification-ai
   ```
3. **Run the App:**
   Simply double-click the `index.html` file to open it in your default web browser.

*(Alternatively, you can use a local server like Live Server for VS Code or run `npx http-server` for the best development experience).*

## 🖼️ How It Works

1. The webpage loads the required TensorFlow engines and fetches the MobileNet model in the background.
2. The user drags & drops an image into the UI dropzone area.
3. The native JavaScript `FileReader` API reads the image and displays a preview securely in the browser.
4. The Image is passed to `mobilenet.classify()`, executing localized CNN predictions over the image structures.
5. The application dynamically updates the UI to list the most probable recognizable classes alongside their calculated confidence scores as a percentage.

## 🤝 Contributing

Contributions, issues, and feature requests are welcome! Feel free to fork the repository and submit a pull request.

## 📝 License

This project is distributed under the MIT License.
