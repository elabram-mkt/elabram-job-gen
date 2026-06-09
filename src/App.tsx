/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef, useEffect } from 'react';
import html2canvas from 'html2canvas';
import { Download, Upload, Image as ImageIcon } from 'lucide-react';

const DEFAULT_IMAGE = "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?q=80&w=1470&auto=format&fit=crop";

interface FlyerSettings {
  companyName: string;
  companySubtext: string;
  jobTitle: string;
  location: string;
  descriptions: string;
  requirements: string;
  footerPrefix: string;
  footerUrl: string;
  imageUrl: string;
}

export default function App() {
  const [settings, setSettings] = useState<FlyerSettings>({
    companyName: 'Elabram',
    companySubtext: 'JOB OPPORTUNITY',
    jobTitle: 'BUSINESS\nTRANSLATOR\n/INTERPRETER\n(MANDARIN)',
    location: 'ALL, THAILAND',
    descriptions: `Interpret during meetings, conference calls, negotiations, and daily business interactions\nWork closely with internal teams to understand context and apply appropriate business terminology\nProofread and edit translated materials to ensure clarity, accuracy, and consistency\nSupport cross-functional communication between Thai, Mandarin, and English-speaking teams\nAssist with administrative and coordination tasks as assigned`,
    requirements: `Fluency in Mandarin, Thai, and English (spoken and written)\nStrong communication and interpersonal skills\nExperience in translation or interpreting in a business or corporate environment is preferred\nCandidates with sales experience in related industries will be given priority\nWillingness to travel frequently for business purposes\nFresh graduates with excellent language and translation skills are welcome to apply`,
    footerPrefix: 'Submit your CV to',
    footerUrl: 'job.elabram.com',
    imageUrl: DEFAULT_IMAGE,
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

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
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
      const canvas = await html2canvas(flyerRef.current, {
        scale: 2, // 2x resolution for better quality
        useCORS: true,
        backgroundColor: '#1c1946',
      });
      const link = document.createElement('a');
      link.download = `${settings.jobTitle.replace(/\\n/g, ' ').replace(/\\//g, '')}-Flyer.png`;
      link.href = canvas.toDataURL('image/png');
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
              <label className="block text-sm font-medium text-gray-700 mb-1">Company Name</label>
              <input type="text" name="companyName" value={settings.companyName} onChange={handleInputChange} className="w-full rounded-md border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Company Subtext</label>
              <input type="text" name="companySubtext" value={settings.companySubtext} onChange={handleInputChange} className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500" />
            </div>
          </div>

          <hr className="border-gray-100" />

          {/* Job Info */}
          <div className="space-y-4">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-gray-500">Job Details</h3>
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
            style={{ backgroundColor: '#1c1946' }}
          >
            {/* 1. Curved Accents & Image Layout */}
            <div 
              className="absolute top-0 left-0" 
              style={{ width: '64%', height: '45.5%', backgroundColor: '#eb5324', borderBottomRightRadius: '100% 100%' }}
            ></div>
            <div 
              className="absolute top-0 left-0" 
              style={{ width: '62%', height: '43.5%', backgroundColor: '#fcd400', borderBottomRightRadius: '100% 100%' }}
            ></div>
            <div 
              className="absolute top-0 left-0 overflow-hidden" 
              style={{ width: '60%', height: '41.5%', borderBottomRightRadius: '100% 100%' }}
            >
              <img 
                src={settings.imageUrl} 
                className="w-full h-full object-cover object-top" 
                alt="Flyer Feature" 
                crossOrigin="anonymous"
              />
            </div>

            {/* 2. Top Right Header Area */}
            <div className="absolute top-[50px] right-[50px] w-[350px] flex flex-col items-end text-right">
              
              {/* Company Logo/Name mock */}
              <div className="flex items-center">
                 <span className="text-white text-[38px] font-bold tracking-tight">{settings.companyName}</span>
              </div>
              
              <div className="text-white tracking-[0.1em] text-[18px] font-semibold mt-1">
                {settings.companySubtext}
              </div>

              {/* Job Title Block */}
              <div className="mt-8 text-[#fcd400] text-[52px] font-bold leading-[1.05] uppercase tracking-wide">
                {settings.jobTitle.split('\n').map((line, i) => (
                  <div key={i}>{line}</div>
                ))}
              </div>

              {/* Location */}
              <div className="text-white text-[24px] font-bold mt-3 uppercase tracking-wide">
                {settings.location}
              </div>
            </div>

            {/* 3. Main Content Sections */}
            {/* 
                Content must start below the image curve.
                The image curve is 41.5% of 1131 ≈ 469px.
                We position the content container at top: 510px to leave breathing room.
            */}
            <div className="absolute top-[530px] left-[50px] right-[50px]">
              
              <div className="mb-10">
                <h2 className="text-[#fcd400] text-[24px] font-bold mb-4 uppercase tracking-wide">
                  JOB DESCRIPTIONS
                </h2>
                <ul className="text-white space-y-2">
                  {settings.descriptions.split('\n').filter(Boolean).map((desc, i) => (
                    <li key={i} className="flex items-start text-[20px] leading-snug">
                      <span className="mr-3 text-white text-[28px] leading-[0.6]">•</span>
                      <span>{desc}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h2 className="text-[#fcd400] text-[24px] font-bold mb-4 uppercase tracking-wide">
                  REQUIREMENTS
                </h2>
                <ul className="text-white space-y-2 pb-10">
                  {settings.requirements.split('\n').filter(Boolean).map((req, i) => (
                    <li key={i} className="flex items-start text-[20px] leading-snug">
                      <span className="mr-3 text-white text-[28px] leading-[0.6]">•</span>
                      <span>{req}</span>
                    </li>
                  ))}
                </ul>
              </div>

            </div>

            {/* 4. Footer */}
            <div className="absolute bottom-[40px] right-[50px] text-right flex items-center justify-end">
              <span className="text-[22px] font-bold text-white mr-3">
                {settings.footerPrefix}
              </span>
              <span className="text-[#fcd400] text-[24px] font-bold">
                {settings.footerUrl}
              </span>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}

