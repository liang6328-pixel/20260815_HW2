# Resume Filter

A local web application for screening resumes against your criteria using DeepSeek AI.

## Features

- **Criteria Filters**: Industry, Role, Company Background, Years of Experience
- **Multiple Upload Methods**: Individual files, multiple files, or entire folders
- **AI-Powered Evaluation**: Uses Claude API for intelligent resume matching
- **Clear Results**: Match/No match verdicts with reasoning for each candidate
- **Summary Statistics**: Total, matched, not matched, and failed counts

## Prerequisites

- Node.js (v16 or higher) - [Download](https://nodejs.org/)
- DeepSeek API Key - [Get one](https://platform.deepseek.com/)

## Setup Instructions

### 1. Install Dependencies

```bash
npm install
```

### 2. Set Up API Key

Create a `.env` file in the project root (or use the existing `.env.example` as a template):

```bash
cp .env.example .env
```

Edit `.env` and add your DeepSeek API key:

```
DEEPSEEK_API_KEY=sk-de...your-key-here...
```

### 3. Start the Application

```bash
npm start
```

The app will start on `http://localhost:3000`

Open your browser and navigate to that URL. You should see the Resume Filter interface.

## How to Use

1. **Select Criteria** (optional): Use the dropdown filters at the top to specify:
   - Industry
   - Role/Position Level
   - Company Background
   - Years of Experience
   
   Leave any filter set to "Any" to skip that criterion.

2. **Upload Resumes**: Choose one of two methods:
   - **Individual/Multiple Files**: Click "Select Resume Files" and choose one or more files
   - **Entire Folder**: Click "Select Folder" and choose a directory containing resumes
   
   Supported formats: PDF, DOCX, TXT

3. **Evaluate**: Click the "Evaluate Resumes" button

4. **Review Results**: The app will display:
   - Match/No Match badge for each resume
   - A 1-2 sentence explanation of why the candidate matched or didn't match
   - Summary counts at the top

## How It Works

1. **Text Extraction**: The app extracts text from PDF, DOCX, and TXT files
2. **AI Evaluation**: Each resume is sent to DeepSeek API along with your selected criteria
3. **Intelligent Matching**: DeepSeek evaluates the resume and provides a structured verdict
4. **Results Display**: Results are shown with match status and reasoning

## File Support

- **PDF**: Full text extraction from PDF documents
- **DOCX**: Extracts text from Word documents
- **TXT**: Plain text files

Files that fail to parse are marked with an error in the results.

## Troubleshooting

### "API Key not found" error
- Make sure you created a `.env` file with your DeepSeek API key
- Verify the key is correct (starts with `sk-de-`)

### Files fail to parse
- Ensure files are in a supported format (PDF, DOCX, TXT)
- PDFs with images or complex layouts may not extract text properly
- Try converting to a simpler format if extraction fails

### Application won't start
- Verify Node.js is installed: `node --version`
- Check that port 3000 is not already in use
- Try: `npm install` again to ensure all dependencies are installed

## Supported Models

The application uses `deepseek-chat` for resume evaluation. You can modify the model in `server.js` line 16 if needed.

## Privacy

- Resumes are only sent to DeepSeek's API for evaluation
- No data is stored locally or persisted beyond your session
- Each evaluation is independent

## License

This project is provided as-is for personal use.
