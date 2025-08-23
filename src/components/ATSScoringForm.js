import React, { useState } from 'react';
import './ATSScoringForm.css';
import { chatAPI } from '../services/api';

  // Declare global pdfjsLib variable for ESLint
  /* global pdfjsLib */
  
  const ATSScoringForm = () => {
    // Hide welcome message after 5 seconds
    React.useEffect(() => {
      const timer = setTimeout(() => {
        setShowWelcome(false);
      }, 5000);
      
      return () => clearTimeout(timer);
    }, []);
  const [selectedFile, setSelectedFile] = useState(null);
  const [jobDescription, setJobDescription] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [showWelcome, setShowWelcome] = useState(true);
  const [selectedModel, setSelectedModel] = useState("HuggingFaceH4/zephyr-7b-beta");
  const [analysisResult, setAnalysisResult] = useState(null);


  const handleFileChange = (event) => {
    const file = event.target.files[0];
    setSelectedFile(file);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    
    if (!selectedFile || !jobDescription.trim()) {
      alert('Please select a file and enter a job description');
      return;
    }

    setIsLoading(true);
    
    try {
      // Parse PDF content
      const fileContent = await parseFileContent(selectedFile);
      
      console.log('=== ATS SCORING SUBMISSION ===');
      console.log('File Name:', selectedFile.name);
      console.log('File Size:', selectedFile.size, 'bytes');
      console.log('File Type:', selectedFile.type);
      console.log('Job Description:', jobDescription);
      console.log('=== PARSED FILE CONTENT ===');
      console.log(fileContent);
      console.log('=== END OF CONTENT ===');

      // Prepare data for AI analysis
      const analysisData = {
        resumeContent: fileContent,
        jobDescription: jobDescription,
        fileName: selectedFile.name,
        model: selectedModel
      };

      // Call AI analysis API
      const analysisResult = await chatAPI.analyzeWithAI(analysisData);
      
      console.log('=== AI ANALYSIS RESULT ===');
      console.log(analysisResult);
      console.log('=== END OF ANALYSIS ===');
      
      alert('ATS scoring completed with AI analysis! Check console for details.');
      
      // Reset form
      setSelectedFile(null);
      setJobDescription('');
      setAnalysisResult(analysisResult || analysisResult.reply);

      
    } catch (error) {
      console.error('Error parsing file content:', error);
      alert('Error parsing file content. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const parseFileContent = async (file) => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      
      reader.onload = async (event) => {
        try {
          if (file.type === 'application/pdf') {
            // Extract text content from PDF using PDF.js
            if (typeof pdfjsLib === 'undefined') {
              resolve('PDF.js library not loaded. Please refresh the page and try again.');
              return;
            }
            
            const arrayBuffer = event.target.result;
            const pdf = await pdfjsLib.getDocument({ data: arrayBuffer }).promise;
            let fullText = '';
            
            // Extract text from all pages
            for (let pageNum = 1; pageNum <= pdf.numPages; pageNum++) {
              const page = await pdf.getPage(pageNum);
              const textContent = await page.getTextContent();
              const pageText = textContent.items.map(item => item.str).join(' ');
              fullText += pageText + '\n';
            }
            
            resolve(fullText.trim());
          } else if (file.type.includes('word') || file.type.includes('document')) {
            // For Word documents, we'll show a message since we can't parse them in browser
            resolve('Word document content cannot be extracted in the browser. Please convert to PDF or text format.');
          } else if (file.type === 'text/plain' || file.type === 'text/html') {
            // For text files, return the text content
            resolve(event.target.result);
          } else {
            // For other file types
            resolve(`File type ${file.type} is not supported for text extraction.`);
          }
        } catch (error) {
          reject(error);
        }
      };
      
      reader.onerror = () => {
        reject(new Error('Failed to read file'));
      };
      
      // Read as ArrayBuffer for PDFs, as text for text files
      if (file.type === 'application/pdf') {
        reader.readAsArrayBuffer(file);
      } else if (file.type === 'text/plain' || file.type === 'text/html') {
        reader.readAsText(file);
      } else {
        reader.readAsArrayBuffer(file);
      }
    });
  };

  return (
    <div className="ats-scoring-container">
      <form onSubmit={handleSubmit} className="ats-scoring-form">
        <div className="form-row">
          <div className="file-upload-container">
            <label htmlFor="resume-upload" className="file-upload-label">
              <div className="file-upload-box">
                {selectedFile ? (
                  <div className="file-selected">
                    <span className="file-icon">📄</span>
                    <span className="file-name">{selectedFile.name}</span>
                  </div>
                ) : (
                  <div className="file-placeholder">
                    <span className="upload-icon">📁</span>
                    <span>Choose Resume</span>
                  </div>
                )}
              </div>
            </label>
            <input
              id="resume-upload"
              type="file"
              accept=".pdf,.doc,.docx"
              onChange={handleFileChange}
              className="file-input"
            />
          </div>

          <div className="text-input-container">
            <input
              type="text"
              placeholder="Enter job description or paste job posting..."
              value={jobDescription}
              onChange={(e) => setJobDescription(e.target.value)}
              className="job-description-input"
              disabled={isLoading}
            />
          </div>

            {/* Model Selection */}
        <div className="model-selection">
          <label htmlFor="model-select">Choose AI Model:</label>
          <select
            id="model-select"
            value={selectedModel}
            onChange={(e) => setSelectedModel(e.target.value)}
            className="model-dropdown"
            disabled={isLoading}
          >
            <option value="HuggingFaceH4/zephyr-7b-beta">Zephyr 7B Beta</option>
            <option value="mistralai/Mistral-7B-Instruct-v0.2">
              Mistral 7B Instruct
            </option>
            <option value="gpt-4o-mini">
              GPT-4o-mini
            </option>
          </select>
        </div>

                      <button
              type="submit"
              className="submit-button"
              disabled={isLoading || !selectedFile || !jobDescription.trim()}
            >
            {isLoading ? (
              <span className="loading">
                <span className="spinner"></span>
                Scoring...
              </span>
            ) : (
              'Get ATS Score'
            )}
          </button>
        </div>
      </form>
      {analysisResult && (
        <div className="analysis-result">
          <h3>Analysis Result</h3>
          <p>{analysisResult}</p>
        </div>
      )}
    </div>
  );
};

export default ATSScoringForm;
