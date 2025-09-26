import React, { useState, useCallback } from 'react';
import { useDropzone } from 'react-dropzone'; // Pastikan ini diimpor

function Dropzone({ onFilesSelected }) {
  const [files, setFiles] = useState([]);

  // Callback untuk react-dropzone
  const onDrop = useCallback(acceptedFiles => {
    // Gabungkan file baru dengan yang sudah ada, batasi hingga 3
    const updatedFiles = [...files, ...acceptedFiles].slice(0, 3);
    setFiles(updatedFiles);
    onFilesSelected(updatedFiles);
  }, [files, onFilesSelected]);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'image/jpeg': ['.jpeg', '.jpg'],
      'image/png': ['.png'],
      'application/pdf': ['.pdf'],
      'application/msword': ['.doc'],
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document': ['.docx']
    },
    maxFiles: 3,
  });

  const removeFile = (fileToRemove) => {
    const updatedFiles = files.filter(file => file !== fileToRemove);
    setFiles(updatedFiles);
    onFilesSelected(updatedFiles);
  };

  const formatFileSize = (bytes) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB', 'TB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  return (
    <div className="border-dashed border-2 border-gray-300 rounded-lg p-6 text-center h-48 flex flex-col justify-center hover:border-sky-600 shadow-lg dark:border-gray-600 dark:hover:border-sky-400 bg-gray-100 dark:bg-gray-600">
      {files.length === 0 ? (
        <div
          {...getRootProps()}
          className="cursor-pointer"
        >
          <input {...getInputProps()} />
          <svg className="mx-auto h-12 w-12 text-gray-400" stroke="currentColor" fill="none" viewBox="0 0 48 48">
            <path d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 01-4 4H12a4 4 0 01-4-4v-4m32-4l-3.172-3.172a4 4 0 00-5.656 0L28 28m0 0l4 4m-20-8l4-4m-6 4l2 2" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          {isDragActive ? (
            <h5 className="text-gray-500 mt-2">Lepaskan file di sini...</h5>
          ) : (
            <h5 className="text-gray-500 mt-2">Tarik dan lepas file di sini, atau klik untuk memilih file</h5>
          )}
          <p className="text-gray-400 text-sm mt-1">Maksimal 3 file • PDF, DOC, DOCX, JPG, PNG (Maks 10MB per file)</p>
        </div>
      ) : (
        <div className="mt-4">
          <ul className="divide-y divide-gray-200">
            {files.map((file, index) => (
              <li key={index} className="py-2 flex justify-between items-center">
                <div className="flex-1">
                  <p className="text-sm font-medium text-gray-900">{file.name}</p>
                  <p className="text-sm text-gray-500">{formatFileSize(file.size)}</p>
                </div>
                <button
                  type="button"
                  onClick={() => removeFile(file)}
                  className="ml-4 text-red-600 hover:text-red-900"
                >
                  Hapus
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

export default Dropzone;