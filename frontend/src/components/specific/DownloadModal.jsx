import React from 'react';
import { X, FileText, FileSpreadsheet } from 'lucide-react';

const DownloadModal = ({ isOpen, onClose, onDownload }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
      <div className="bg-white p-8 rounded-xl shadow-lg w-full max-w-sm text-center">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-bold text-gray-800">Select Download Format</h2>
          <button onClick={onClose} className="text-gray-500 hover:text-gray-800">
            <X size={24} />
          </button>
        </div>
        <p className="text-gray-600 mb-6">Choose the format for the applicant data file.</p>
        <div className="flex justify-center gap-4">
          <button
            onClick={() => onDownload('excel')}
            className="flex items-center gap-2 bg-green-600 text-white px-4 py-2 rounded-lg font-semibold hover:bg-green-700 transition-colors"
          >
            <FileSpreadsheet size={20} />
            Excel (.xlsx)
          </button>
          <button
            onClick={() => onDownload('pdf')}
            className="flex items-center gap-2 bg-red-600 text-white px-4 py-2 rounded-lg font-semibold hover:bg-red-700 transition-colors"
          >
            <FileText size={20} />
            PDF (.pdf)
          </button>
        </div>
      </div>
    </div>
  );
};

export default DownloadModal;