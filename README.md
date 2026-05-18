# Skin Cancer Detection Frontend

## Overview
This is the frontend for an AI-assisted skin cancer screening flow. The user uploads a skin image, the frontend sends it to the AI prediction endpoint, and the result page displays the diagnosis, confidence, risk level, recommendations, detailed probabilities, the selected image, and a medical disclaimer.

## Pages
- `Main/Main.html`: Upload image and send it to the AI endpoint.
- `Login/PR.html`: Login form ready for backend integration.
- `Registration/Rgstr.html`: Account creation form ready for backend integration.
- `Forgot/Frgt.html`: Password reset request form ready for backend integration.
- `Result/rslt.html`: Medical report page with image preview and report download.

## How to run locally
1. Open the project folder in VS Code.
2. Install the Live Server extension.
3. Right-click `index.html` or `Main/Main.html`.
4. Choose `Open with Live Server`.

Do not open the HTML files by double-clicking directly. The project uses root-relative paths, so it should run from a local server.

## Backend endpoints expected later
The frontend is ready for another developer to connect the backend. Current URLs are stored in `assets/js/config.js`.

### Auth backend
Base URL: `http://localhost:5000`

Expected endpoints:
- `POST /login`
- `POST /register`
- `POST /forgot-password`

### AI backend
Base URL: `http://127.0.0.1:8000`

Expected endpoint:
- `POST /predict`

Expected prediction response can include:
```json
{
  "type": "Melanoma",
  "confidence": 93,
  "risk": "High",
  "recommendation": "Please consult a dermatologist as soon as possible.",
  "melanoma": 93,
  "nevus": 4,
  "bcc": 3
}
```

Alternative keys such as `diagnosis`, `prediction`, `class`, `probability`, `score`, `riskLevel`, and `risk_level` are also handled on the Result page.

## Notes
- This is frontend-only for now.
- Browser alerts were replaced with branded in-page modals.
- The AI result is not a medical diagnosis and does not replace a dermatologist consultation.
