/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef, useEffect } from 'react';
import domtoimage from 'dom-to-image-more';
import { Download, Upload, Image as ImageIcon, AlignLeft, AlignCenter, AlignRight } from 'lucide-react';

const DEFAULT_IMAGE = "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?q=80&w=1470&auto=format&fit=crop";

interface FlyerSettings {
  jobTitle: string;
  location: string;
  descriptions: string;
  requirements: string;
  footerPrefix: string;
  footerUrl: string;
  imageUrl: string;
  fontFamily: string;
  headerAlignment: 'left' | 'center' | 'right';
  headerFontSize: 'small' | 'medium' | 'large';
  logoUrl: string;
}

export default function App() {
  const [settings, setSettings] = useState<FlyerSettings>({
    jobTitle: 'BUSINESS\nTRANSLATOR\n/INTERPRETER\n(MANDARIN)',
    location: 'ALL, THAILAND',
    descriptions: `Interpret during meetings, conference calls, negotiations, and daily business interactions\nWork closely with internal teams to understand context and apply appropriate business terminology\nProofread and edit translated materials to ensure clarity, accuracy, and consistency\nSupport cross-functional communication between Thai, Mandarin, and English-speaking teams\nAssist with administrative and coordination tasks as assigned`,
    requirements: `Fluency in Mandarin, Thai, and English (spoken and written)\nStrong communication and interpersonal skills\nExperience in translation or interpreting in a business or corporate environment is preferred\nCandidates with sales experience in related industries will be given priority\nWillingness to travel frequently for business purposes\nFresh graduates with excellent language and translation skills are welcome to apply`,
    footerPrefix: 'Submit your CV to',
    footerUrl: 'job.elabram.com',
    imageUrl: DEFAULT_IMAGE,
    fontFamily: "'Inter', sans-serif",
    headerAlignment: 'right',
    headerFontSize: 'medium',
    logoUrl: '',
  });

  const [scale, setScale] = useState(1);
  const previewContainerRef = useRef<HTMLDivElement>(null);
  const flyerRef = useRef<HTMLDivElement>(null);
  const [isExporting, setIsExporting] = useState(false);

  // Auto-scale the flyer to fit the preview panel
  useEffect(() => {
    const updateScale = () => {
      if (previewContainerRef.current) {
        const { clientWidth, clientHeight } = previewContainerRef.current;
        // Flyer original size is 800x1131
        const scaleFit = Math.min((clientWidth - 64) / 800, (clientHeight - 64) / 1131);
        setScale(Math.max(0.1, scaleFit));
      }
    };
    
    updateScale();
    window.addEventListener('resize', updateScale);
    return () => window.removeEventListener('resize', updateScale);
  }, []);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setSettings(prev => ({ ...prev, [name]: value }));
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        if (event.target?.result) {
          setSettings(prev => ({ ...prev, imageUrl: event.target!.result as string }));
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const downloadFlyer = async () => {
    if (!flyerRef.current) return;
    try {
      setIsExporting(true);
      const dataUrl = await domtoimage.toPng(flyerRef.current, {
        bgcolor: '#1c1946',
        scale: 2, // 2x resolution
      });
      const link = document.createElement('a');
      link.download = `${settings.jobTitle.replace(/\\n/g, ' ').replace(/\\//g, '')}-Flyer.png`;
      link.href = dataUrl;
      link.click();
    } catch (err) {
      console.error('Failed to export image', err);
      alert('Failed to generate image. Try again.');
    } finally {
      setIsExporting(false);
    }
  };

  return (
    <div className="flex h-screen w-full font-sans bg-gray-50 overflow-hidden text-gray-900">
      
      {/* Left Panel: Editor Form */}
      <div className="w-[420px] bg-white border-r border-gray-200 flex flex-col shadow-lg z-10 shrink-0">
        <div className="p-6 border-b border-gray-100 bg-white">
          <h1 className="text-2xl font-bold tracking-tight text-gray-900">Flyer Generator</h1>
          <p className="text-gray-500 text-sm mt-1">Live preview on the right. Download when ready.</p>
        </div>
        
        <div className="p-6 overflow-y-auto flex-1 space-y-6">
          {/* Header Info */}
          <div className="space-y-4">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-gray-500">Header Information</h3>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Typography (Font)</label>
              <select name="fontFamily" value={settings.fontFamily} onChange={handleInputChange} className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-white">
                <option value="'Inter', sans-serif">Inter</option>
                <option value="'Roboto', sans-serif">Roboto</option>
                <option value="'Montserrat', sans-serif">Montserrat</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Header Alignment</label>
              <div className="flex bg-gray-100 rounded-md p-1 border border-gray-200">
                <button
                  type="button"
                  onClick={() => setSettings(prev => ({ ...prev, headerAlignment: 'left' }))}
                  className={`flex-1 flex justify-center items-center py-1.5 rounded text-sm font-medium transition-colors ${settings.headerAlignment === 'left' ? 'bg-white shadow-sm text-indigo-600' : 'text-gray-500 hover:text-gray-900'}`}
                >
                  <AlignLeft className="w-4 h-4 mr-1.5" /> Left
                </button>
                <button
                  type="button"
                  onClick={() => setSettings(prev => ({ ...prev, headerAlignment: 'center' }))}
                  className={`flex-1 flex justify-center items-center py-1.5 rounded text-sm font-medium transition-colors ${settings.headerAlignment === 'center' ? 'bg-white shadow-sm text-indigo-600' : 'text-gray-500 hover:text-gray-900'}`}
                >
                  <AlignCenter className="w-4 h-4 mr-1.5" /> Center
                </button>
                <button
                  type="button"
                  onClick={() => setSettings(prev => ({ ...prev, headerAlignment: 'right' }))}
                  className={`flex-1 flex justify-center items-center py-1.5 rounded text-sm font-medium transition-colors ${settings.headerAlignment === 'right' ? 'bg-white shadow-sm text-indigo-600' : 'text-gray-500 hover:text-gray-900'}`}
                >
                  <AlignRight className="w-4 h-4 mr-1.5" /> Right
                </button>
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Header Size</label>
              <div className="flex bg-gray-100 rounded-md p-1 border border-gray-200">
                <button
                  type="button"
                  onClick={() => setSettings(prev => ({ ...prev, headerFontSize: 'small' }))}
                  className={`flex-1 flex justify-center items-center py-1.5 rounded text-sm font-medium transition-colors ${settings.headerFontSize === 'small' ? 'bg-white shadow-sm text-indigo-600' : 'text-gray-500 hover:text-gray-900'}`}
                >
                  Small
                </button>
                <button
                  type="button"
                  onClick={() => setSettings(prev => ({ ...prev, headerFontSize: 'medium' }))}
                  className={`flex-1 flex justify-center items-center py-1.5 rounded text-sm font-medium transition-colors ${settings.headerFontSize === 'medium' ? 'bg-white shadow-sm text-indigo-600' : 'text-gray-500 hover:text-gray-900'}`}
                >
                  Medium
                </button>
                <button
                  type="button"
                  onClick={() => setSettings(prev => ({ ...prev, headerFontSize: 'large' }))}
                  className={`flex-1 flex justify-center items-center py-1.5 rounded text-sm font-medium transition-colors ${settings.headerFontSize === 'large' ? 'bg-white shadow-sm text-indigo-600' : 'text-gray-500 hover:text-gray-900'}`}
                >
                  Large
                </button>
              </div>
            </div>
          </div>

          <hr className="border-gray-100" />

          {/* Job Info */}
          <div className="space-y-4">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-gray-500">Job Details</h3>
            <div>
               <label className="block text-sm font-medium text-gray-700 mb-2">Company Logo (Optional)</label>
               <label className="flex items-center justify-center w-full px-4 py-2 bg-gray-50 border border-dashed border-gray-300 rounded-md cursor-pointer hover:bg-gray-100 transition-colors">
                  <div className="flex items-center gap-2">
                     <Upload className="w-4 h-4 text-gray-400" />
                     <span className="text-sm text-gray-500 font-medium">Upload Logo</span>
                  </div>
                  <input type="file" accept="image/*" className="hidden" onChange={(e) => {
                     const file = e.target.files?.[0];
                     if (file) {
                       const reader = new FileReader();
                       reader.onload = (event) => {
                         if (event.target?.result) {
                           setSettings(prev => ({ ...prev, logoUrl: event.target!.result as string }));
                         }
                       };
                       reader.readAsDataURL(file);
                     }
                  }} />
               </label>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Job Title (Use Enters for Layout)</label>
              <textarea name="jobTitle" rows={4} value={settings.jobTitle} onChange={handleInputChange} className="w-full rounded-md border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500 font-mono text-sm leading-tight" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Location</label>
              <input type="text" name="location" value={settings.location} onChange={handleInputChange} className="w-full rounded-md border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500" />
            </div>
          </div>

          <hr className="border-gray-100" />

          {/* Content */}
          <div className="space-y-4">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-gray-500">Body Content</h3>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Job Descriptions (One per line)</label>
              <textarea name="descriptions" rows={6} value={settings.descriptions} onChange={handleInputChange} className="w-full rounded-md border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500 text-sm" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Requirements (One per line)</label>
              <textarea name="requirements" rows={6} value={settings.requirements} onChange={handleInputChange} className="w-full rounded-md border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500 text-sm" />
            </div>
          </div>

          <hr className="border-gray-100" />

          {/* Footer */}
          <div className="space-y-4">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-gray-500">Footer</h3>
             <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Text Prefix</label>
              <input type="text" name="footerPrefix" value={settings.footerPrefix} onChange={handleInputChange} className="w-full rounded-md border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Call to Action (Yellow Text)</label>
              <input type="text" name="footerUrl" value={settings.footerUrl} onChange={handleInputChange} className="w-full rounded-md border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500" />
            </div>
          </div>

          <hr className="border-gray-100" />

          {/* Image Upload */}
          <div className="space-y-4 pb-6">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-gray-500">Main Image</h3>
            <div>
               <label className="block text-sm font-medium text-gray-700 mb-2">Upload Custom Image</label>
               <label className="flex items-center justify-center w-full px-4 py-3 bg-gray-50 border-2 border-dashed border-gray-300 rounded-md cursor-pointer hover:bg-gray-100 transition-colors">
                  <div className="flex flex-col items-center gap-1">
                     <ImageIcon className="w-6 h-6 text-gray-400" />
                     <span className="text-sm text-gray-500 font-medium">Click to upload</span>
                  </div>
                  <input type="file" accept="image/*" className="hidden" onChange={handleImageUpload} />
               </label>
            </div>
          </div>
        </div>
        
        {/* Export Button Fixed at Bottom */}
        <div className="p-4 border-t border-gray-200 bg-gray-50">
          <button 
            onClick={downloadFlyer}
            disabled={isExporting}
            className="w-full bg-indigo-600 hover:bg-indigo-700 active:bg-indigo-800 text-white font-medium py-3 px-4 rounded-lg flex items-center justify-center gap-2 transition-colors disabled:opacity-70 disabled:cursor-not-allowed shadow-sm"
          >
            <Download className="w-5 h-5" />
            {isExporting ? 'Generating Image...' : 'Download as Image'}
          </button>
        </div>
      </div>

      {/* Right Panel: Live Preview */}
      {/* 
        We use a dark subtle background pattern to ensure contrast against the flyer canvas.
        The flyer canvas is wrapped in an origin-center scaled container to adapt to viewport.
      */}
      <div 
        ref={previewContainerRef}
        className="flex-1 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] bg-gray-800 relative flex items-center justify-center overflow-hidden"
      >
        <div 
          style={{ 
            transform: `scale(${scale})`, 
            width: '800px', 
            height: '1131px', 
            transformOrigin: 'center center' 
          }} 
          className="shadow-[0_20px_50px_rgba(0,0,0,0.5)] transition-transform duration-200 ease-out"
        >
          {/* FLYER RENDER CANVAS */}
          <div 
            id="flyer-node" 
            ref={flyerRef}
            className="w-full h-full relative overflow-hidden font-sans select-none"
            style={{ backgroundColor: '#1c1946', fontFamily: settings.fontFamily }}
          >
            {/* 1. Curved Accents & Image Layout */}
            <div 
              className="absolute top-0 left-0" 
              style={{ width: '54%', height: '39%', backgroundColor: '#eb5324', borderBottomRightRadius: '100% 100%' }}
            ></div>
            <div 
              className="absolute top-0 left-0" 
              style={{ width: '52%', height: '37%', backgroundColor: '#fcd400', borderBottomRightRadius: '100% 100%' }}
            ></div>
            <div 
              className="absolute top-0 left-0 overflow-hidden" 
              style={{ width: '50%', height: '35%', borderBottomRightRadius: '100% 100%' }}
            >
              <img 
                src={settings.imageUrl} 
                className="w-full h-full object-cover object-top" 
                alt="Flyer Feature" 
                crossOrigin="anonymous"
              />
            </div>

            {/* 2. Top Right Header Area */}
            <div className={`absolute top-[50px] right-[50px] w-[350px] flex flex-col ${
              settings.headerAlignment === 'left' ? 'items-start text-left' : 
              settings.headerAlignment === 'center' ? 'items-center text-center' : 
              'items-end text-right'
            }`}>
              
              {settings.logoUrl && (
                 <img 
                   src={settings.logoUrl} 
                   alt="Company Logo" 
                   className={`object-contain mb-2 ${
                     settings.headerFontSize === 'small' ? 'h-[32px]' : 
                     settings.headerFontSize === 'large' ? 'h-[48px]' : 
                     'h-[40px]'
                   }`}
                   crossOrigin="anonymous"
                 />
              )}

              {/* Job Title Block */}
              <div className={`mt-8 text-[#fcd400] font-bold leading-[1.05] uppercase tracking-wide ${
                settings.headerFontSize === 'small' ? 'text-[32px]' : 
                settings.headerFontSize === 'large' ? 'text-[48px]' : 
                'text-[40px]'
              }`}>
                {settings.jobTitle.split('\n').map((line, i) => (
                  <div key={i}>{line}</div>
                ))}
              </div>

              {/* Location */}
              <div className={`text-white font-bold mt-3 uppercase tracking-wide ${
                settings.headerFontSize === 'small' ? 'text-[16px]' : 
                settings.headerFontSize === 'large' ? 'text-[24px]' : 
                'text-[20px]'
              }`}>
                {settings.location}
              </div>
            </div>

            {/* 3. Main Content Sections */}
            {/* 
                Content must start below the image curve.
                The image curve is 35% of 1131 ≈ 395px.
                We position the content container at top: 440px to leave breathing room.
            */}
            <div className="absolute top-[440px] left-[50px] right-[50px]">
              
              <div className="mb-10">
                <h2 className="text-[#fcd400] text-[20px] font-bold mb-4 uppercase tracking-wide">
                  JOB DESCRIPTIONS
                </h2>
                <ul className="text-white space-y-2">
                  {settings.descriptions.split('\n').filter(Boolean).map((desc, i) => (
                    <li key={i} className="flex items-start text-[16px] leading-snug">
                      <span className="mr-3 text-white text-[20px] leading-[0.6]">•</span>
                      <span>{desc}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h2 className="text-[#fcd400] text-[20px] font-bold mb-4 uppercase tracking-wide">
                  REQUIREMENTS
                </h2>
                <ul className="text-white space-y-2 pb-10">
                  {settings.requirements.split('\n').filter(Boolean).map((req, i) => (
                    <li key={i} className="flex items-start text-[16px] leading-snug">
                      <span className="mr-3 text-white text-[20px] leading-[0.6]">•</span>
                      <span>{req}</span>
                    </li>
                  ))}
                </ul>
              </div>

            </div>

            {/* 4. Footer */}
            <div className="absolute bottom-[40px] right-[50px] text-right flex items-center justify-end">
              <span className="text-[18px] font-bold text-white mr-3">
                {settings.footerPrefix}
              </span>
              <span className="text-[#fcd400] text-[20px] font-bold">
                {settings.footerUrl}
              </span>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}

