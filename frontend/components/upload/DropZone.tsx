'use client';

import { useCallback, useState } from 'react';
import { Upload, Image, Table } from 'lucide-react';
import { UploadedFile } from '@/lib/types';

interface DropZoneProps {
  onFilesUploaded: (files: UploadedFile[]) => void;
}

export function DropZone({ onFilesUploaded }: DropZoneProps) {
  const [isDragOver, setIsDragOver] = useState(false);
  const [uploadedCount, setUploadedCount] = useState(0);

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
  }, []);

  const processFiles = useCallback((fileList: FileList) => {
    const newFiles: UploadedFile[] = Array.from(fileList).map(file => ({
      id: Math.random().toString(36).substring(7),
      name: file.name,
      size: file.size,
      type: file.type,
      status: 'uploaded' as const,
    }));

    setUploadedCount(prev => prev + newFiles.length);
    onFilesUploaded(newFiles);
  }, [onFilesUploaded]);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
    processFiles(e.dataTransfer.files);
  }, [processFiles]);

  const handleFileInput = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      processFiles(e.target.files);
    }
  }, [processFiles]);

  return (
    <div
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      className={`relative border-2 border-dashed rounded-xl p-6 md:p-8 text-center transition-all cursor-pointer ${
        isDragOver
          ? 'border-blue bg-blue/5'
          : 'border-border hover:border-blue/50 hover:bg-muted/50'
      }`}
    >
      <input
        type="file"
        multiple
        accept=".csv,.xlsx,.xls,.jpg,.jpeg,.png"
        onChange={handleFileInput}
        className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
      />

      <div className="flex flex-col items-center gap-3 md:gap-4">
        <div className={`w-12 h-12 md:w-16 md:h-16 rounded-full flex items-center justify-center transition-colors ${
          isDragOver ? 'bg-blue/10' : 'bg-muted'
        }`}>
          <Upload className={`w-6 h-6 md:w-8 md:h-8 ${isDragOver ? 'text-blue' : 'text-slate'}`} />
        </div>

        <div>
          <p className="text-sm md:text-base text-ink font-medium">
            {isDragOver ? 'Drop your files here' : 'Drop your receipts here'}
          </p>
          <p className="text-xs md:text-sm text-slate mt-1">
            or click to browse
          </p>
        </div>

        <div className="flex items-center gap-3 md:gap-4 text-xs text-slate">
          <span className="flex items-center gap-1">
            <Table className="w-3 h-3" /> CSV
          </span>
          <span className="flex items-center gap-1">
            <Table className="w-3 h-3" /> Excel
          </span>
          <span className="flex items-center gap-1">
            <Image className="w-3 h-3" /> Images
          </span>
        </div>

        {uploadedCount > 0 && (
          <p className="text-xs md:text-sm text-emerald font-medium">
            {uploadedCount} file{uploadedCount > 1 ? 's' : ''} uploaded
          </p>
        )}
      </div>
    </div>
  );
}
