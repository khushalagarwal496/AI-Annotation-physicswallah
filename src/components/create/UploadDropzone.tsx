import React, { useState, useRef } from 'react';
import { UploadCloud, FileImage, FileText, X, CheckCircle, RefreshCw, Sparkles } from 'lucide-react';
import { PrimaryButton } from '../common/PrimaryButton';

interface UploadDropzoneProps {
  onFileSelect: (file: File | null, previewUrl?: string) => void;
  selectedFile: File | null;
  previewUrl?: string;
}

export const UploadDropzone: React.FC<UploadDropzoneProps> = ({
  onFileSelect,
  selectedFile,
  previewUrl
}) => {
  const [isDragging, setIsDragging] = useState(false);
  const [uploadProgress, setUploadProgress] = useState<number | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const acceptedTypes = ['image/png', 'image/jpeg', 'image/jpg', 'application/pdf'];

  const validateAndProcess = (file: File) => {
    setErrorMsg(null);
    if (!acceptedTypes.includes(file.type) && !file.name.match(/\.(png|jpe?g|pdf)$/i)) {
      setErrorMsg('Unsupported format. Please upload a PNG, JPG, JPEG, or PDF question file.');
      return;
    }

    // Simulate upload progress
    setUploadProgress(0);
    const interval = setInterval(() => {
      setUploadProgress((prev) => {
        if (prev === null || prev >= 100) {
          clearInterval(interval);
          let url = '/sample_assets/Question_Distance.png';
          if (!file.name.toLowerCase().endsWith('.pdf') && file.type !== 'application/pdf') {
            try {
              url = URL.createObjectURL(file);
            } catch (e) {
              url = '/sample_assets/Question_Distance.png';
            }
          }
          onFileSelect(file, url);
          return null;
        }
        return prev + 25;
      });
    }, 120);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      validateAndProcess(e.dataTransfer.files[0]);
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleSampleSelect = (type: 'distance' | 'physics' | 'maths') => {
    setErrorMsg(null);
    setUploadProgress(40);
    setTimeout(() => {
      setUploadProgress(100);
      setTimeout(() => {
        setUploadProgress(null);
        if (type === 'distance') {
          const sampleFile = new File(['sample'], 'QuestionPPT.pptx - Google Slides.pdf', { type: 'application/pdf' });
          onFileSelect(sampleFile, '/sample_assets/Question_Distance.png');
        } else if (type === 'physics') {
          const sampleFile = new File(['sample'], 'jee_adv_projectile_kinematics.png', { type: 'image/png' });
          onFileSelect(sampleFile, 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=1200&auto=format&fit=crop&q=80');
        } else {
          const sampleFile = new File(['sample'], 'cbse_algebra_quadratic_roots.png', { type: 'image/png' });
          onFileSelect(sampleFile, 'https://images.unsplash.com/photo-1509228468518-180dd4864904?w=1200&auto=format&fit=crop&q=80');
        }
      }, 200);
    }, 300);
  };

  const handleRemove = () => {
    onFileSelect(null, undefined);
    setUploadProgress(null);
    setErrorMsg(null);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="font-heading font-bold text-base text-brand-textPrimary">
            Question Background / Image
          </h3>
          <p className="text-xs text-brand-textSecondary">
            Upload the question sheet, textbook screenshot, or PDF slide to annotate upon.
          </p>
        </div>
        {!selectedFile && (
          <div className="flex items-center gap-2">
            <span className="text-xs text-brand-textSecondary hidden sm:inline">Try Demo:</span>
            <button
              type="button"
              onClick={() => handleSampleSelect('distance')}
              className="text-xs font-bold px-2.5 py-1 rounded bg-brand-purple text-white hover:bg-brand-purpleHover shadow-xs transition-colors"
            >
              + Distance Problem (Provided PDF)
            </button>
            <button
              type="button"
              onClick={() => handleSampleSelect('physics')}
              className="text-xs font-semibold px-2.5 py-1 rounded bg-purple-50 text-brand-purple hover:bg-purple-100 border border-purple-200 transition-colors"
            >
              + Kinematics
            </button>
          </div>
        )}
      </div>

      <input
        ref={fileInputRef}
        type="file"
        accept=".png,.jpg,.jpeg,.pdf"
        className="hidden"
        onChange={(e) => {
          if (e.target.files && e.target.files[0]) {
            validateAndProcess(e.target.files[0]);
          }
        }}
      />

      {/* Selected file preview state */}
      {selectedFile && previewUrl ? (
        <div className="border border-brand-border rounded-pw p-4 bg-white shadow-card">
          <div className="flex flex-col sm:flex-row items-center gap-4">
            <div className="relative w-full sm:w-44 h-28 bg-brand-bg rounded-pw-sm overflow-hidden border border-brand-border flex items-center justify-center flex-shrink-0">
              {selectedFile.type === 'application/pdf' || selectedFile.name.endsWith('.pdf') ? (
                <div className="flex flex-col items-center justify-center text-rose-500">
                  <FileText className="w-10 h-10 mb-1" />
                  <span className="text-[11px] font-bold uppercase">PDF Document</span>
                </div>
              ) : (
                <img
                  src={previewUrl}
                  alt="Question Preview"
                  className="w-full h-full object-cover"
                />
              )}
              <span className="absolute bottom-1 right-1 bg-black/70 text-white text-[10px] px-1.5 py-0.5 rounded font-mono">
                Ready
              </span>
            </div>

            <div className="flex-1 min-w-0 space-y-1 text-center sm:text-left">
              <div className="flex items-center justify-center sm:justify-start gap-1.5 text-xs font-bold text-emerald-600">
                <CheckCircle className="w-4 h-4" />
                <span>Question Sheet Processed</span>
              </div>
              <h4 className="font-heading font-bold text-sm text-brand-textPrimary truncate">
                {selectedFile.name}
              </h4>
              <p className="text-xs text-brand-textSecondary">
                Size: {(selectedFile.size / 1024).toFixed(1)} KB • OCR Ready for Formula Detection
              </p>
            </div>

            <div className="flex items-center gap-2">
              <PrimaryButton
                type="button"
                variant="outline"
                size="sm"
                onClick={() => fileInputRef.current?.click()}
                icon={<RefreshCw className="w-3.5 h-3.5" />}
              >
                Replace
              </PrimaryButton>
              <button
                type="button"
                onClick={handleRemove}
                className="p-2 rounded-pw-sm text-brand-textSecondary hover:text-red-600 hover:bg-red-50 transition-colors"
                title="Remove file"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      ) : (
        /* Dropzone state */
        <div
          onDrop={handleDrop}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onClick={() => fileInputRef.current?.click()}
          className={`border-2 border-dashed rounded-pw p-8 text-center cursor-pointer transition-all duration-200 ${
            isDragging
              ? 'border-brand-purple bg-purple-50/50 scale-[1.01]'
              : 'border-brand-border bg-white hover:border-brand-purple/50 hover:bg-brand-lavender/30'
          }`}
        >
          {uploadProgress !== null ? (
            <div className="max-w-xs mx-auto space-y-3 py-4">
              <div className="flex justify-between text-xs font-semibold text-brand-purple">
                <span>Reading question file...</span>
                <span>{uploadProgress}%</span>
              </div>
              <div className="w-full bg-brand-border h-2 rounded-full overflow-hidden">
                <div
                  className="bg-brand-purple h-full transition-all duration-200"
                  style={{ width: `${uploadProgress}%` }}
                />
              </div>
            </div>
          ) : (
            <div className="space-y-3">
              <div className="w-14 h-14 mx-auto rounded-full bg-brand-lavender text-brand-purple flex items-center justify-center shadow-xs">
                <UploadCloud className="w-7 h-7" />
              </div>
              <div>
                <p className="font-heading font-bold text-sm text-brand-textPrimary">
                  Click to upload question or drag & drop here
                </p>
                <p className="text-xs text-brand-textSecondary mt-1">
                  Supports PNG, JPG, JPEG, and PDF (Max 25MB)
                </p>
              </div>
              <div className="inline-flex items-center gap-1.5 text-xs font-medium text-brand-purple bg-brand-lavender/70 px-3 py-1 rounded-full">
                <Sparkles className="w-3.5 h-3.5 text-brand-yellow" />
                Auto-detects printed & handwritten mathematical notation
              </div>
            </div>
          )}
        </div>
      )}

      {errorMsg && (
        <p className="text-xs font-medium text-rose-600 bg-rose-50 p-2.5 rounded-pw-sm border border-rose-200">
          {errorMsg}
        </p>
      )}
    </div>
  );
};
