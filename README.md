# 📄 Resume Screener

> **AI-powered resume screening in minutes, not hours.** Screen resumes against your criteria using DeepSeek's intelligent language model—no brittle keyword matching, just smart evaluation.

[![License](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)
[![Node.js](https://img.shields.io/badge/node-v16+-green.svg)](https://nodejs.org/)
[![DeepSeek](https://img.shields.io/badge/powered%20by-DeepSeek-blue.svg)](https://deepseek.com)

---

## ✨ Features

🎯 **Smart Filtering**
- Filter by Industry, Role, Company Background, Years of Experience
- Each criterion is optional—use only what you need
- AI evaluates resumes holistically, not just keywords

📂 **Flexible Resume Upload**
- Upload individual files or multiple at once
- Drag entire folders to screen all resumes inside
- Supports PDF, DOCX, and TXT formats

⚡ **Instant Results**
- See which candidates match your criteria
- Get clear explanations for each verdict
- View summary counts at a glance

🚀 **Fast & Affordable**
- Uses DeepSeek API for cost-effective screening
- Runs entirely on your local machine
- No cloud storage, your data stays private

---

## 🎬 Quick Start

### Prerequisites
- **Node.js** v16+ ([Download](https://nodejs.org/))
- **DeepSeek API Key** ([Get free key](https://platform.deepseek.com/))

### 1️⃣ Clone or Download
```bash
git clone https://github.com/liang6328-pixel/20260815_HW2.git
cd 20260815_HW2
```

### 2️⃣ Install Dependencies
```bash
npm install
```

### 3️⃣ Set Up API Key
Create `.env` file in the project root:
```bash
cp .env.example .env
```

Edit `.env` and add your DeepSeek API key:
```
DEEPSEEK_API_KEY=sk-your-key-here
```

### 4️⃣ Start the App
```bash
npm start
```

Open **http://localhost:3000** in your browser. That's it! 🎉

---

## 📖 How to Use

### Step 1: Set Criteria (Optional)
Use the filter dropdowns at the top:
- **Industry**: AI, Telecommunication, IT, Media, Retail, or Others
- **Role**: VP, Director, Manager, Sales, or Others
- **Company**: AWS, Google, Microsoft, IBM, OpenAI, etc.
- **Experience**: 1–5 yrs, 5–10 yrs, 10–15 yrs, 15+ yrs

Leave filters set to "Any" to skip them.

### Step 2: Upload Resumes
Choose one method:
- **Single/Multiple Files**: Click "Select Resume Files"
- **Entire Folder**: Click "Select Folder" to batch upload

Supported formats: **PDF • DOCX • TXT**

### Step 3: Evaluate
Click **"Evaluate Resumes"** and watch the magic happen.

### Step 4: Review Results
See for each candidate:
- ✅ **Match** or ❌ **No Match** badge
- 💡 Brief explanation of why
- 📊 Summary: Total, Matched, Not Matched, Failed

---

## 🛠 Tech Stack

| Component | Technology |
|-----------|-----------|
| **Frontend** | HTML5, CSS3, Vanilla JavaScript |
| **Backend** | Node.js, Express.js |
| **AI** | DeepSeek API (deepseek-chat) |
| **Text Extraction** | pdf-parse, mammoth |
| **File Upload** | Multer |

---

## 📂 What Gets Evaluated

The AI evaluates each resume against **all selected criteria**:
- ✓ Does the candidate work in the specified industry?
- ✓ Does their role match your level?
- ✓ Have they worked at the right companies?
- ✓ Do they have sufficient years of experience?

If you select criteria, **all must align**. If you leave filters as "Any," candidates pass.

---

## 🔒 Privacy & Security

✅ Resumes are sent **only to DeepSeek's API** for evaluation  
✅ **No data stored locally** beyond your session  
✅ **No tracking**, no analytics, no logging  
✅ API key kept safe in `.env` (never committed to git)  

---

## ⚙️ Troubleshooting

### "API Key is invalid"
- Verify key in DeepSeek console at https://platform.deepseek.com/api_keys
- Ensure account has credits/balance
- Regenerate the key if needed

### Files fail to parse
- Ensure files are PDF, DOCX, or TXT
- PDFs with complex layouts may need conversion
- Try a different format if one fails

### Port 3000 already in use
- Change port in `server.js` line 9: `const PORT = 3001;`
- Then restart: `npm start`

### Can't find Node.js
- Install from https://nodejs.org/
- Verify: `node --version`

---

## 📋 File Support

| Format | Support | Notes |
|--------|---------|-------|
| **PDF** | ✅ Full | Scanned PDFs may have issues |
| **DOCX** | ✅ Full | Word documents, all versions |
| **TXT** | ✅ Full | Plain text, UTF-8 preferred |

---

## 🚀 Next Steps

- **Customize**: Edit filter options in `public/index.html`
- **Change Model**: Use `deepseek-coder` in `server.js` for code-focused evals
- **Deploy**: Host on Heroku, Railway, or Render (requires backend hosting)
- **Extend**: Add database storage, email notifications, etc.

---

## 📝 License

MIT License — Use freely, modify as needed.

---

## 🤝 Contributing

Found a bug or have a feature idea? Feel free to open an issue or submit a PR!

---

**Made with ❤️ using DeepSeek AI**

[⭐ Star this repo if it's useful!](https://github.com/liang6328-pixel/20260815_HW2)

[📘 Read the full docs](https://github.com/liang6328-pixel/20260815_HW2/wiki)
