// app/page.js
'use client';

import { useState } from 'react';

export default function ResultViewer() {
  const [semester, setSemester] = useState('Sem2');
  const [rollNumber, setRollNumber] = useState('0');
  const [pdfUrl, setPdfUrl] = useState(null);

  const getRollId = (roll) => {
    const rollNum = parseInt(roll, 10);
    if (isNaN(rollNum)) return null;
    return (17459 + rollNum).toString();
  };

  const generatePdfUrl = () => {
    const rollNum = parseInt(rollNumber, 10);
    if (rollNum <= 0) {
      alert('Please select a valid roll number');
      return;
    }
    const rollId = getRollId(rollNumber);
    const url = `https://resultbac.ivyeduerp.com/Portal_Student/pfdRes.aspx?fpath=~/Portal_Student/Reports/2024/${semester}/R/${rollId}.pdf`;
    setPdfUrl(url);
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold text-center mb-10 text-blue-800">
          BAC Result Viewer
        </h1>

        <div className="bg-white rounded-xl shadow-lg p-8 mb-8">
          <div className="grid md:grid-cols-3 gap-6">

            {/* Semester Dropdown */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Semester
              </label>
              <select
                value={semester}
                onChange={(e) => { setSemester(e.target.value); setPdfUrl(null); }}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 text-gray-900"
              >
                <option value="Sem2" className="text-gray-500">Sem2 (select)</option>
                <option value="Sem1">Sem1</option>
                <option value="Sem2">Sem2</option>
                <option value="Sem3">Sem3</option>
                <option value="Sem4">Sem4</option>
                <option value="Sem5">Sem5</option>
                <option value="Sem6">Sem6</option>
              </select>
            </div>

            {/* Roll Number Dropdown */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Roll Number
              </label>
              <select
                value={rollNumber}
                onChange={(e) => { setRollNumber(e.target.value); setPdfUrl(null); }}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 text-gray-900"
              >
                <option value="0" className="text-gray-500">0 (select your roll)</option>
                {Array.from({ length: 150 }, (_, i) => i + 1).map((num) => (
                  <option key={num} value={num}>{num}</option>
                ))}
              </select>
            </div>

            {/* Show Button */}
            <div className="flex items-end">
              <button
                onClick={generatePdfUrl}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-lg transition"
              >
                Show Result
              </button>
            </div>
          </div>
        </div>

        {/* PDF Viewer */}
        {pdfUrl && (
          <div className="bg-white rounded-xl shadow-lg overflow-hidden">
            <div className="bg-blue-600 text-white px-6 py-3 font-semibold">
              Result: {semester} - Roll No: {rollNumber} 
            </div>
            <iframe src={pdfUrl} className="w-full h-screen border-0" title="Result PDF" allowFullScreen />
            <div className="p-4 bg-gray-100 text-center">
              <a href={pdfUrl} target="_blank" rel="noopener noreferrer" className="text-blue-600 underline">
                Open in new tab if not loading
              </a>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}