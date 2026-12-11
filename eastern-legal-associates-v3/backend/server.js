const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = 5000;
const DATA_FILE = path.join(__dirname, 'data.json');

app.use(cors());
app.use(express.json());

if (!fs.existsSync(DATA_FILE)) {
  fs.writeFileSync(
    DATA_FILE,
    JSON.stringify({ consultations: [], careers: [] }, null, 2)
  );
}

const readData = () => JSON.parse(fs.readFileSync(DATA_FILE, 'utf8'));
const writeData = (data) =>
  fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2));

app.get('/api/firm-info', (req, res) => {
  res.json({
    firmName: 'EASTERN LEGAL ASSOCIATES',
    tagline: 'Advocates & Legal Consultants',
    proprietor: 'Purnankar Biswas',
    designation: 'Proprietor & Advocate, High Court at Calcutta',
    phone: '+91 8967125588',
    email: 'adv.purnankar77@gmail.com',
    address:
      'Jotynagar, Adarshapally Rd, Sulanggari, Hatiara, Kestopur, Kolkata, West Bengal 700162',
    practiceAreas: [
      {
        id: 'civil-litigation',
        title: 'Civil & Commercial Litigation',
        tagline: 'High Court at Calcutta & Commercial Courts',
        summary:
          'Representation before the Hon’ble High Court at Calcutta, District Courts, and Commercial Tribunals in complex civil suits, injunctions, specific performance, and contractual disputes.'
      },
      {
        id: 'criminal-defense',
        title: 'Criminal Defense & Bail Matters',
        tagline: 'Anticipatory Bail, BNSS & Trial Advocacy',
        summary:
          'Anticipatory bail, regular bail, quashing petitions under BNSS / Section 482 CrPC, and trial defense across Kolkata, Barasat, and West Bengal courts.'
      },
      {
        id: 'property-real-estate',
        title: 'Property, Land & Real Estate Law',
        tagline: 'Title Due Diligence, Deeds & Partition',
        summary:
          'Chain deed verification, conveyance drafting, mutation, partition suits, RERA matters, and landlord-tenant dispute resolution.'
      },
      {
        id: 'writ-constitutional',
        title: 'Constitutional & Writ Jurisdiction',
        tagline: 'Article 226 Petitions before High Court',
        summary:
          'Filing and arguing Writ Petitions under Article 226 before the High Court at Calcutta concerning service, municipal, and statutory rights.'
      },
      {
        id: 'corporate-advisory',
        title: 'Corporate & Regulatory Advisory',
        tagline: 'Contracts, MSME Recovery & Arbitration',
        summary:
          'Business incorporation, commercial agreements, MSME dispute resolution, arbitration, and statutory compliance.'
      },
      {
        id: 'family-matrimonial',
        title: 'Family & Matrimonial Law',
        tagline: 'Divorce, Custody, Probate & Succession',
        summary:
          'Confidential legal counsel in mutual consent divorce, maintenance, child custody, probate, and succession certificates.'
      }
    ]
  });
});

app.post('/api/consultations', (req, res) => {
  const { fullName, email, phone, practiceArea, message } = req.body;
  if (!fullName || !phone || !message) {
    return res
      .status(400)
      .json({ success: false, message: 'Name, phone, and matter summary are required.' });
  }

  const db = readData();
  const entry = {
    id: Date.now(),
    fullName,
    email: email || 'Not provided',
    phone,
    practiceArea: practiceArea || 'General Legal Consultation',
    message,
    submittedAt: new Date().toISOString()
  };

  db.consultations.push(entry);
  writeData(db);

  res.status(201).json({
    success: true,
    message: 'Your consultation request has been logged with Eastern Legal Associates.',
    data: entry
  });
});

app.post('/api/careers', (req, res) => {
  const { applicantName, email, phone, role, university, note } = req.body;
  if (!applicantName || !email || !role) {
    return res
      .status(400)
      .json({ success: false, message: 'Applicant name, email, and role are required.' });
  }

  const db = readData();
  const application = {
    id: Date.now(),
    applicantName,
    email,
    phone: phone || 'Not provided',
    role,
    university: university || 'Not specified',
    note: note || '',
    appliedAt: new Date().toISOString()
  };

  db.careers.push(application);
  writeData(db);

  res.status(201).json({
    success: true,
    message: 'Application received. Chambers will review and respond shortly.',
    data: application
  });
});

app.listen(PORT, () => {
  console.log(`Eastern Legal Associates API running on http://localhost:${PORT}`);
});
