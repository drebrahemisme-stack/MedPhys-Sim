# MedPhys Sim

**Medical Physics Training Simulator** · محاكي تدريب الفيزياء الطبية

## 🎯 What is it?

MedPhys Sim is a gamified educational platform that trains medical 
physicists and radiology students on **Quality Control (QC)**, 
**Quality Assurance (QA)**, and **Dosimetry** testing for medical 
imaging devices.

The simulator replicates the real clinical workflow — from phantom 
alignment and scan parameter configuration, to image analysis, ROI 
measurement, and result interpretation — across **6 imaging devices**:

- CT Scanner
- X-Ray
- Mammography
- DEXA
- Cath Lab
- PET-CT

## 🎓 Who is it for?

- **Students** learning medical physics from scratch (Guided Mode)
- **Experts** testing their knowledge (Assessment Mode)
- **Institutions** training their staff (Multi-Tenant support)

## ✨ Key Features

- 🎮 **Gamified learning** — scenarios, skill trees, and progressive unlocking
- 📚 **Dual-mode learning** — Guided (with explanations) vs Assessment (exam-style)
- 🧪 **Realistic phantoms** — ACR, Catphan, CTDI, and more, with real tolerances
- 📊 **Detailed feedback** — every measurement evaluated against AAPM/ACR standards
- 📱 **PWA** — installable, works offline
- 🌐 **Multi-tenant** — isolated data per institution
- 🔐 **Granular access control** — per-device, per-feature permissions

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React + TypeScript + Tailwind CSS |
| State | Context API + Zustand |
| Backend | Firebase (Auth, Firestore, Storage) |
| Deployment | Firebase Hosting |
| Offline | Workbox (PWA) |
| Notifications | Telegram Bot + EmailJS |

## ⚠️ Disclaimer

MedPhys Sim is an **educational simulation** designed for training 
purposes only. All reference data (phantoms, tolerances, standards) 
are based on published medical physics guidelines (AAPM, ACR, IEC). 

**This tool is NOT intended for clinical use, actual equipment 
testing, or patient-related decisions.**

## 📄 License

MIT
