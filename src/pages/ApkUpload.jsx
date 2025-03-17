import React, { useState, useRef } from 'react';
import axios from '../config/axios.config';

const ApkFileUploader = () => {
  const [files, setFiles] = useState([]);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [uploadStatus, setUploadStatus] = useState('');
  const [uploadError, setUploadError] = useState('');
  const [isDragging, setIsDragging] = useState(false);
  const dropAreaRef = useRef(null);
  const cancelTokenRef = useRef(null);

  // Remote server URL where the file will be uploaded
  const UPLOAD_URL = 'https://your-api-endpoint.com/upload';

  const handleFileChange = event => {
    const selectedFiles = Array.from(event.target.files);
    processFiles(selectedFiles);
  };

  const handleDragOver = e => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = e => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = e => {
    e.preventDefault();
    setIsDragging(false);

    const droppedFiles = Array.from(e.dataTransfer.files);
    processFiles(droppedFiles);
  };

  const processFiles = newFiles => {
    // Filter for only APK files
    const apkFiles = newFiles.filter(
      file => file.name.endsWith('.apk') || file.type === 'application/vnd.android.package-archive',
    );

    if (apkFiles.length === 0) {
      setUploadError('Please select valid APK files');
      return;
    }

    const tempFiles = apkFiles.map(file => {
      return {
        file: file,
        isCompleted: false,
        isLoading: false,
      };
    });

    setFiles(prevFiles => [...prevFiles, ...tempFiles]);
    setUploadError('');
    setUploadStatus('');
  };

  const uploadFile = async fileObj => {
    // Create form data
    const formData = new FormData();
    // Use 'apk' as the key name as required
    formData.append('apk', fileObj.file);

    // Create a cancel token
    // cancelTokenRef.current = axios.CancelToken.source();

    try {
      // Update this file's status
      setFiles(prevFiles => prevFiles.map(f => (f.file === fileObj.file ? { ...f, isLoading: true } : f)));

      // Make the upload request
      const response = await axios.post('/game-assets/upload-apk', formData, {
        // cancelToken: cancelTokenRef.current.token,
        onUploadProgress: progressEvent => {
          const percentCompleted = Math.round((progressEvent.loaded * 100) / progressEvent.total);
          setUploadProgress(percentCompleted);
        },
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });

      // Handle successful upload
      if (response.status >= 200 && response.status < 300) {
        // Mark this file as completed
        setFiles(prevFiles =>
          prevFiles.map(f => (f.file === fileObj.file ? { ...f, isCompleted: true, isLoading: false } : f)),
        );
        return true;
      } else {
        throw new Error(`Server responded with status: ${response.status}`);
      }
    } catch (err) {
      console.log(err);
      setUploadError(`Upload failed for ${fileObj.file.name}: ${err.response.data.errors.join('\n')}`);
      setFiles(prevFiles => prevFiles.map(f => (f.file === fileObj.file ? { ...f, isLoading: false } : f)));

      return false;
    }
  };

  const handleUpload = async () => {
    if (files.length === 0) {
      setUploadError('Please select APK files first');
      return;
    }

    setIsUploading(true);
    setUploadProgress(0);
    setUploadError('');
    setUploadStatus('Uploading...');

    // Process files sequentially
    for (const fileObj of files) {
      if (!fileObj.isCompleted && !fileObj.isLoading) {
        setUploadStatus(`Uploading ${fileObj.file.name}...`);
        const success = await uploadFile(fileObj);

        if (!success) {
          setIsUploading(false);
          return;
        }
      }
    }

    // All files uploaded
    setUploadStatus('All files uploaded successfully!');
    setIsUploading(false);
  };

  const cancelUpload = () => {
    if (cancelTokenRef.current) {
      cancelTokenRef.current.cancel('Upload canceled by user');
      setIsUploading(false);
    }
  };

  const removeFile = fileToRemove => {
    setFiles(files.filter(f => f.file !== fileToRemove));
  };

  return (
    <div className="p-6 max-w-md mx-auto bg-white rounded-xl shadow-md">
      <h2 className="text-xl font-bold mb-4">APK File Uploader</h2>

      <div
        ref={dropAreaRef}
        className={`mb-4 p-6 border-2 border-dashed rounded-lg text-center ${
          isDragging ? 'border-blue-500 bg-blue-50' : 'border-gray-300'
        }`}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
      >
        <p className="text-gray-600">Drag and drop APK files here, or</p>
        <input
          type="file"
          accept=".apk,application/vnd.android.package-archive"
          onChange={handleFileChange}
          className="hidden"
          id="file-upload"
          multiple
        />
        <label
          htmlFor="file-upload"
          className="mt-2 inline-block px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 cursor-pointer"
        >
          Browse Files
        </label>
      </div>

      {files.length > 0 && (
        <div className="mb-4">
          <h3 className="font-medium mb-2">Selected Files:</h3>
          <ul className="bg-gray-50 rounded divide-y">
            {files.map((fileObj, index) => (
              <li key={index} className="p-3 flex justify-between items-center">
                <div>
                  <p className="text-sm font-medium truncate">{fileObj.file.name}</p>
                  <p className="text-xs text-gray-500">{Math.round(fileObj.file.size / 1024)} KB</p>
                </div>
                <div className="flex items-center">
                  {fileObj.isCompleted && <span className="text-green-600 mr-2">✓</span>}
                  {fileObj.isLoading && <span className="text-blue-600 mr-2">⟳</span>}
                  <button
                    onClick={() => removeFile(fileObj.file)}
                    className="text-red-500 hover:text-red-700"
                    disabled={isUploading}
                  >
                    ✕
                  </button>
                </div>
              </li>
            ))}
          </ul>
        </div>
      )}

      {uploadError && <div className="mb-4 p-3 bg-red-50 text-red-700 rounded">{uploadError}</div>}

      {isUploading && (
        <div className="mb-4">
          <div className="w-full bg-gray-200 rounded-full h-2.5">
            <div className="bg-blue-600 h-2.5 rounded-full" style={{ width: `${uploadProgress}%` }}></div>
          </div>
          <p className="text-sm text-center mt-1">{uploadProgress}% uploaded</p>
        </div>
      )}

      {uploadStatus && !uploadError && (
        <div className="mb-4 p-3 bg-green-50 text-green-700 rounded">{uploadStatus}</div>
      )}

      <div className="flex space-x-4">
        <button
          onClick={handleUpload}
          disabled={files.length === 0 || isUploading || files.every(f => f.isCompleted)}
          className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed"
        >
          Upload APK Files
        </button>

        {isUploading && (
          <button onClick={cancelUpload} className="px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700">
            Cancel
          </button>
        )}
      </div>
    </div>
  );
};

export default ApkFileUploader;
