# Backend Setup Guide

## Option 1: Node.js/Express Backend (Recommended)

### Step 1: Create Backend Folder
```bash
mkdir backend
cd backend
npm init -y
```

### Step 2: Install Dependencies
```bash
npm install express multer cors nodemailer dotenv
```

### Step 3: Create server.js
```javascript
const express = require('express');
const multer = require('multer');
const cors = require('cors');
const nodemailer = require('nodemailer');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());

// Configure file storage
const storage = multer.diskStorage({
  destination: 'uploads/',
  filename: (req, file, cb) => {
    const uniqueName = Date.now() + '-' + file.originalname;
    cb(null, uniqueName);
  }
});

const upload = multer({ 
  storage,
  limits: { fileSize: 5 * 1024 * 1024 } // 5MB limit
});

// Email configuration
const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS
  }
});

// Career form endpoint
app.post('/api/careers', upload.fields([
  { name: 'resume', maxCount: 1 },
  { name: 'idProof', maxCount: 1 }
]), async (req, res) => {
  try {
    const formData = req.body;
    const files = req.files;
    
    // Send email notification
    const mailOptions = {
      from: process.env.EMAIL_USER,
      to: 'hr@deltacubes.us',
      subject: `New Career Application - ${formData.name}`,
      html: `
        <h2>New Career Application</h2>
        <p><strong>Name:</strong> ${formData.name}</p>
        <p><strong>Email:</strong> ${formData.email}</p>
        <p><strong>Contact:</strong> ${formData.contactNumber}</p>
        <p><strong>LinkedIn:</strong> ${formData.linkedin}</p>
        <p><strong>Technology:</strong> ${formData.technology}</p>
        <p><strong>Primary Skill:</strong> ${formData.primarySkill}</p>
        <p><strong>Secondary Skill:</strong> ${formData.secondarySkill}</p>
        <p><strong>Location:</strong> ${formData.location}</p>
        <p><strong>Experience:</strong> ${formData.yearsOfExp} years</p>
      `,
      attachments: [
        {
          filename: files.resume[0].originalname,
          path: files.resume[0].path
        },
        {
          filename: files.idProof[0].originalname,
          path: files.idProof[0].path
        }
      ]
    };
    
    await transporter.sendMail(mailOptions);
    
    res.json({ 
      success: true, 
      message: 'Application submitted successfully!' 
    });
  } catch (error) {
    console.error('Error:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Error submitting application' 
    });
  }
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
```

### Step 4: Create .env file
```
EMAIL_USER=your-email@gmail.com
EMAIL_PASS=your-app-password
PORT=3001
```

### Step 5: Update React App
In `src/components/CareerForm.js`, change:
```javascript
const response = await fetch('http://localhost:3001/api/careers', {
```

### Step 6: Run Backend
```bash
node server.js
```

---

## Option 2: Firebase Backend

### Step 1: Install Firebase
```bash
npm install firebase
```

### Step 2: Create src/firebase.js
```javascript
import { initializeApp } from 'firebase/app';
import { getFirestore, collection, addDoc } from 'firebase/firestore';
import { getStorage, ref, uploadBytes, getDownloadURL } from 'firebase/storage';

const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_AUTH_DOMAIN",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_STORAGE_BUCKET",
  messagingSenderId: "YOUR_MESSAGING_SENDER_ID",
  appId: "YOUR_APP_ID"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const storage = getStorage(app);

export const submitCareerForm = async (formData) => {
  try {
    // Upload resume
    const resumeRef = ref(storage, `resumes/${Date.now()}-${formData.resume.name}`);
    await uploadBytes(resumeRef, formData.resume);
    const resumeURL = await getDownloadURL(resumeRef);
    
    // Upload ID proof
    const idProofRef = ref(storage, `idproofs/${Date.now()}-${formData.idProof.name}`);
    await uploadBytes(idProofRef, formData.idProof);
    const idProofURL = await getDownloadURL(idProofRef);
    
    // Save to Firestore
    await addDoc(collection(db, 'applications'), {
      name: formData.name,
      contactNumber: formData.contactNumber,
      email: formData.email,
      linkedin: formData.linkedin,
      resumeURL,
      idProofURL,
      technology: formData.technology,
      primarySkill: formData.primarySkill,
      secondarySkill: formData.secondarySkill,
      location: formData.location,
      yearsOfExp: formData.yearsOfExp,
      submittedAt: new Date()
    });
    
    return { success: true };
  } catch (error) {
    console.error('Error:', error);
    return { success: false, error };
  }
};
```

### Step 3: Update CareerForm.js
```javascript
import { submitCareerForm } from '../firebase';

const handleSubmit = async (e) => {
  e.preventDefault();
  const result = await submitCareerForm(formData);
  if (result.success) {
    alert('Application submitted successfully!');
  }
};
```

---

## Option 3: Google Sheets Integration

### Using Google Apps Script

1. Create a Google Sheet
2. Go to Extensions > Apps Script
3. Paste this code:

```javascript
function doPost(e) {
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
  const data = JSON.parse(e.postData.contents);
  
  sheet.appendRow([
    new Date(),
    data.name,
    data.contactNumber,
    data.email,
    data.linkedin,
    data.technology,
    data.primarySkill,
    data.secondarySkill,
    data.location,
    data.yearsOfExp
  ]);
  
  return ContentService.createTextOutput(JSON.stringify({
    success: true
  })).setMimeType(ContentService.MimeType.JSON);
}
```

4. Deploy as Web App
5. Use the URL in your React app

---

## Option 4: Serverless (Vercel/Netlify Functions)

### Vercel Function (api/careers.js)
```javascript
const formidable = require('formidable');
const nodemailer = require('nodemailer');

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }
  
  // Parse form data
  const form = new formidable.IncomingForm();
  
  form.parse(req, async (err, fields, files) => {
    if (err) {
      return res.status(500).json({ error: 'Error parsing form' });
    }
    
    // Send email or save to database
    // ... your logic here
    
    res.status(200).json({ success: true });
  });
}
```

---

## Viewing Submitted Data

### Dashboard Options:

1. **Firebase Console**: View data in Firestore
2. **Admin Panel**: Build a React admin dashboard
3. **Google Sheets**: Direct spreadsheet access
4. **Database UI**: Use tools like MongoDB Compass, pgAdmin

### Simple Admin Dashboard (React)

Create `src/pages/Admin.js`:
```javascript
import React, { useEffect, useState } from 'react';
import { collection, getDocs } from 'firebase/firestore';
import { db } from '../firebase';

const Admin = () => {
  const [applications, setApplications] = useState([]);
  
  useEffect(() => {
    const fetchApplications = async () => {
      const querySnapshot = await getDocs(collection(db, 'applications'));
      const apps = querySnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
      setApplications(apps);
    };
    
    fetchApplications();
  }, []);
  
  return (
    <div>
      <h1>Career Applications</h1>
      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Technology</th>
            <th>Experience</th>
            <th>Date</th>
          </tr>
        </thead>
        <tbody>
          {applications.map(app => (
            <tr key={app.id}>
              <td>{app.name}</td>
              <td>{app.email}</td>
              <td>{app.technology}</td>
              <td>{app.yearsOfExp} years</td>
              <td>{app.submittedAt?.toDate().toLocaleDateString()}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Admin;
```

Choose the option that best fits your infrastructure and requirements!
