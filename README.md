# Deltacubes Career Portal

A modern React-based career application page for Deltacubes with image slideshow and comprehensive job application form.

## Features

- Responsive image slideshow with navigation
- Comprehensive career application form
- Social media integration (LinkedIn, Instagram, Facebook, Twitter)
- Modern UI with smooth animations
- File upload support for resume and ID proof

## Installation

1. Install dependencies:
```bash
npm install
```

2. Copy your images to the `public` folder:
   - deltacube.png
   - dettacube.png
   - dletacube.png
   - final.png

3. Start the development server:
```bash
npm start
```

The app will open at http://localhost:3000

## Backend Integration

To connect the form to your backend:

1. Update the API endpoint in `src/components/CareerForm.js`:
```javascript
const response = await fetch('YOUR_BACKEND_API_ENDPOINT', {
  method: 'POST',
  body: formDataToSend
});
```

### Backend Setup Options

#### Option 1: Node.js/Express Backend

Create a simple Express server:

```javascript
const express = require('express');
const multer = require('multer');
const cors = require('cors');

const app = express();
app.use(cors());

const storage = multer.diskStorage({
  destination: 'uploads/',
  filename: (req, file, cb) => {
    cb(null, Date.now() + '-' + file.originalname);
  }
});

const upload = multer({ storage });

app.post('/api/careers', upload.fields([
  { name: 'resume', maxCount: 1 },
  { name: 'idProof', maxCount: 1 }
]), (req, res) => {
  const formData = req.body;
  const files = req.files;
  
  // Save to database or send email
  console.log('Form Data:', formData);
  console.log('Files:', files);
  
  res.json({ success: true, message: 'Application received' });
});

app.listen(3001, () => console.log('Server running on port 3001'));
```

#### Option 2: Firebase Integration

1. Install Firebase:
```bash
npm install firebase
```

2. Create `src/firebase.js`:
```javascript
import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';
import { getStorage } from 'firebase/storage';

const firebaseConfig = {
  // Your Firebase config
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const storage = getStorage(app);
```

3. Update form submission to use Firebase

#### Option 3: Google Sheets Integration

Use a service like SheetDB or Google Apps Script to send form data directly to Google Sheets.

## Build for Production

```bash
npm run build
```

This creates an optimized production build in the `build` folder.

## Deployment

Deploy to:
- Vercel: `vercel deploy`
- Netlify: Drag and drop the `build` folder
- GitHub Pages: Use `gh-pages` package

## Form Fields

- Name (required)
- Contact Number (required)
- Email ID (required)
- LinkedIn Profile
- Resume Upload (required)
- ID Proof Upload (required)
- Technology (required)
- Primary Skill (required)
- Secondary Skill
- Location (required)
- Years of Experience (required)

## Social Media Links

- LinkedIn: https://www.linkedin.com/company/deltacubes/
- Instagram: https://www.instagram.com/deltacubes.us
- Facebook: https://www.facebook.com/DeltacubesTechnology
- Twitter: https://x.com/DeltaCubesTech1
