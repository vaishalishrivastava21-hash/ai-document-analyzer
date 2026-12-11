import React from 'react'
import ReactMarkdown from "react-markdown";

  import { useState } from 'react';
  import axios from 'axios';
import "./App.css";
const App = () => {
const [file, setFile] = useState(null);
const [pdfText, setPdfText] = useState("");
const [question, setQuestion] = useState("");
const [answer, setAnswer] = useState("");
const [started, setStarted] = useState(false);

 function uploadfunction(e) {
  setFile(e.target.files[0]);
}
const handleUpload = async () => {
  const formData = new FormData();

  formData.append("myfile", file);

 const response = await axios.post(
    "https://ai-document-analyzer-ozuf.onrender.com/upload",
    formData
);
setPdfText(response.data.text);
  console.log(response.data);
};
const handleAsk = async () => {
    const response = await axios.post("https://ai-document-analyzer-ozuf.onrender.com/ask", {
        question: question,
        pdfText: pdfText
    });

    setAnswer(response.data.answer);
};
  return (<> {!started? (<div className="intro">
                <h1>Understand Your Documents</h1>

                <h2>Your PDFs, explained by AI.</h2>

                <p>
                    Upload your PDF documents, ask questions
                    and get instant AI-powered answers.
                </p>

                <button onClick={() => setStarted(true)}>
                    Start Now
                </button>
            </div>):(         
    
    <div className='main-container'><h1>Understand your Documents</h1><button onClick={() => setStarted(false)}>
    ← Home
</button>
    <div className='upload-container'><p>Upload a PDF and ask anything about it.</p>
     <div className='button-align'> <input type="file" accept=".pdf" onChange={uploadfunction} />
     <button onClick={handleUpload}>Upload</button></div></div>
   
      
      <div className='Ask-container'>
    <input 
        type="text"
        placeholder="Ask something about your PDF..."
        value={question}
        onChange={(e) => setQuestion(e.target.value)}
    />

    <button onClick={handleAsk}>
        Ask Gemini
    </button>
<div>
   
    {answer ?(<div><h3> Answer:</h3><ReactMarkdown>{answer}</ReactMarkdown></div>) : (<p>No answer yet</p>)}
</div></div>
    </div>)}</>)
  
}

export default App
