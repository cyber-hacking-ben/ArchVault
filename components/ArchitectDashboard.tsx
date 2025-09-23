import React, { useState } from 'react';
import type { ArchitecturalPlan } from '../types';
import { UploadIcon } from './icons/UploadIcon';

interface ArchitectDashboardProps {
  onAddPlan: (newPlan: Omit<ArchitecturalPlan, 'id' | 'purchased'>) => void;
}

export const ArchitectDashboard: React.FC<ArchitectDashboardProps> = ({ onAddPlan }) => {
  const [planName, setPlanName] = useState('');
  const [architectName, setArchitectName] = useState('');
  const [price, setPrice] = useState('');
  const [previewFile, setPreviewFile] = useState<File | null>(null);
  const [fullPlanFile, setFullPlanFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);

  const handlePreviewChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setPreviewFile(file);
      setPreviewUrl(URL.createObjectURL(file));
    }
  };
  
  const handleFullPlanChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFullPlanFile(e.target.files[0]);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!planName || !architectName || !price || !previewFile || !fullPlanFile) {
      alert('Please fill out all fields and upload both files.');
      return;
    }

    onAddPlan({
      name: planName,
      architect: architectName,
      price: parseFloat(price),
      previewImage: previewUrl!,
      fullPlanFile: fullPlanFile,
    });

    // Reset form
    setPlanName('');
    setArchitectName('');
    setPrice('');
    setPreviewFile(null);
    setFullPlanFile(null);
    setPreviewUrl(null);
  };
  
  const FileInput: React.FC<{
    id: string;
    label: string;
    file: File | null;
    onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
    accept: string;
   }> = ({ id, label, file, onChange, accept }) => (
    <div>
        <label htmlFor={id} className="block text-sm font-medium text-slate-700 mb-1">{label}</label>
        <div className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-slate-300 border-dashed rounded-md">
            <div className="space-y-1 text-center">
                <UploadIcon />
                <div className="flex text-sm text-slate-600">
                    <label htmlFor={id} className="relative cursor-pointer bg-white rounded-md font-medium text-base-blue hover:text-blue-700 focus-within:outline-none">
                        <span>Upload a file</span>
                        <input id={id} name={id} type="file" className="sr-only" onChange={onChange} accept={accept} required/>
                    </label>
                    <p className="pl-1">or drag and drop</p>
                </div>
                {file ? (
                   <p className="text-xs text-slate-500">{file.name} ({Math.round(file.size / 1024)} KB)</p>
                ) : (
                   <p className="text-xs text-slate-500">PNG, JPG, PDF up to 10MB</p>
                )}
            </div>
        </div>
    </div>
   );

  return (
    <div className="max-w-4xl mx-auto bg-white p-8 rounded-xl shadow-md">
      <h2 className="text-3xl font-bold text-navy mb-2">Architect Dashboard</h2>
      <p className="text-slate-500 mb-8">Upload your architectural plans to list them on the marketplace.</p>
      
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label htmlFor="planName" className="block text-sm font-medium text-slate-700">Plan Name</label>
              <input type="text" id="planName" value={planName} onChange={(e) => setPlanName(e.target.value)} className="mt-1 block w-full px-3 py-2 bg-white border border-slate-300 rounded-md shadow-sm placeholder-slate-400 focus:outline-none focus:ring-base-blue focus:border-base-blue sm:text-sm" required />
            </div>
            <div>
              <label htmlFor="architectName" className="block text-sm font-medium text-slate-700">Architect / Studio Name</label>
              <input type="text" id="architectName" value={architectName} onChange={(e) => setArchitectName(e.target.value)} className="mt-1 block w-full px-3 py-2 bg-white border border-slate-300 rounded-md shadow-sm placeholder-slate-400 focus:outline-none focus:ring-base-blue focus:border-base-blue sm:text-sm" required />
            </div>
        </div>
        <div>
           <label htmlFor="price" className="block text-sm font-medium text-slate-700">Price (in USD)</label>
           <input type="number" id="price" value={price} onChange={(e) => setPrice(e.target.value)} min="0" step="0.01" className="mt-1 block w-full px-3 py-2 bg-white border border-slate-300 rounded-md shadow-sm placeholder-slate-400 focus:outline-none focus:ring-base-blue focus:border-base-blue sm:text-sm" required />
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <FileInput id="previewFile" label="Preview Image (Isometric Render)" file={previewFile} onChange={handlePreviewChange} accept="image/png, image/jpeg" />
            <FileInput id="fullPlanFile" label="Full Plan File (PDF, DWG, etc.)" file={fullPlanFile} onChange={handleFullPlanChange} accept=".pdf,.dwg,.zip" />
        </div>

        {previewUrl && (
            <div>
                <p className="text-sm font-medium text-slate-700 mb-2">Image Preview:</p>
                <img src={previewUrl} alt="Preview" className="max-h-64 rounded-lg border border-slate-200" />
            </div>
        )}

        <div>
          <button type="submit" className="w-full flex justify-center py-3 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-base-blue hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-base-blue">
            List Plan on Marketplace
          </button>
        </div>
      </form>
    </div>
  );
};