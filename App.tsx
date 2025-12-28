import React, { useState } from 'react';
import Layout from './components/Layout';
import TagGenerator from './components/Tools/TagGenerator';
import KeywordResearch from './components/Tools/KeywordResearch';
import MetadataOptimizer from './components/Tools/MetadataOptimizer';
import YTSEOHealth from './components/Tools/YTSEOHealth';
import YTKeywordExtractor from './components/Tools/YTKeywordExtractor';
import ThumbnailDownloader from './components/Tools/ThumbnailDownloader';
import YTThumbnailGenerator from './components/Tools/YTThumbnailGenerator';
import InstaCaptionGenerator from './components/Tools/InstaCaptionGenerator';
import InstaCaptionExtractor from './components/Tools/InstaCaptionExtractor';
import InstaDownloader from './components/Tools/InstaDownloader';
import TikTokScripts from './components/Tools/TikTokScripts';
import TikTokHashtags from './components/Tools/TikTokHashtags';
import TikTokCaptionExtractor from './components/Tools/TikTokCaptionExtractor';
import TikTokHookGenerator from './components/Tools/TikTokHookGenerator';
import FacebookCaptions from './components/Tools/FacebookCaptions';
import FacebookAdCopy from './components/Tools/FacebookAdCopy';
import FacebookPostIdeas from './components/Tools/FacebookPostIdeas';
import FacebookHeadlineGenerator from './components/Tools/FacebookHeadlineGenerator';
import ViralIdeas from './components/Tools/ViralIdeas';
import { ToolType, PlatformType } from './types';

const App: React.FC = () => {
  const [activePlatform, setActivePlatform] = useState<PlatformType>(PlatformType.YOUTUBE);
  const [activeTool, setActiveTool] = useState<ToolType>(ToolType.YT_SEO_HEALTH);

  const platforms = [
    { id: PlatformType.YOUTUBE, name: 'YouTube', icon: (
      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M19.615 3.184c-3.604-.246-11.631-.245-15.23 0-3.897.266-4.356 2.62-4.385 8.816.029 6.185.484 8.549 4.385 8.816 3.6.245 11.626.246 15.23 0 3.897-.266 4.356-2.62 4.385-8.816-.029-6.185-.484-8.549-4.385-8.816zm-10.615 12.816v-8l8 4-8 4z"/></svg>
    )},
    { id: PlatformType.INSTAGRAM, name: 'Instagram', icon: (
      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
    )},
    { id: PlatformType.TIKTOK, name: 'TikTok', icon: (
      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.9-.32-1.98-.23-2.81.33-.85.51-1.44 1.43-1.58 2.41-.14 1.01.23 2.08.94 2.79.71.71 1.71 1.02 2.71.84 1.05-.18 1.92-.99 2.22-2.01.15-.49.19-.99.19-1.5-.02-3.35-.01-6.71-.01-10.06z"/></svg>
    )},
    { id: PlatformType.FACEBOOK, name: 'Facebook', icon: (
      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M22.675 0h-21.35c-.732 0-1.325.593-1.325 1.325v21.351c0 .731.593 1.324 1.325 1.324h11.495v-9.294h-3.128v-3.622h3.128v-2.671c0-3.1 1.893-4.788 4.659-4.788 1.325 0 2.463.099 2.795.143v3.24l-1.918.001c-1.504 0-1.795.715-1.795 1.763v2.313h3.587l-.467 3.622h-3.12v9.293h6.116c.73 0 1.323-.593 1.323-1.325v-21.35c0-.732-.593-1.325-1.325-1.325z"/></svg>
    )},
    { id: PlatformType.GROWTH, name: 'Growth', icon: (
      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M13 10V3L4 14h7v7l9-11h-7z"/></svg>
    )}
  ];

  const youtubeTools = [
    { id: ToolType.YT_SEO_HEALTH, name: 'SEO Auditor' },
    { id: ToolType.YT_COMPETITOR_EXTRACT, name: 'Competitor Scraper' },
    { id: ToolType.YT_TAGS, name: 'Tags' },
    { id: ToolType.YT_KEYWORDS, name: 'Keywords' },
    { id: ToolType.YT_OPTIMIZER, name: 'Metadata' },
    { id: ToolType.YT_THUMBNAIL_GEN, name: 'Thumbnail AI' },
    { id: ToolType.YT_THUMBNAIL, name: 'Thumbnail DL' },
  ];

  const instagramTools = [
    { id: ToolType.IG_CAPTION_GEN, name: 'Caption Writer' },
    { id: ToolType.IG_CAPTION_EXTRACT, name: 'Caption Scraper' },
    { id: ToolType.IG_DOWNLOADER, name: 'Downloader' },
  ];

  const tiktokTools = [
    { id: ToolType.TT_SCRIPTS, name: 'Script Architect' },
    { id: ToolType.TT_HASHTAGS, name: 'Trending Tags' },
    { id: ToolType.TT_CAPTION_EXTRACT, name: 'Caption Scraper' },
    { id: ToolType.TT_HOOK_GEN, name: 'Hook Generator' },
  ];

  const facebookTools = [
    { id: ToolType.FB_CAPTION, name: 'Page Captions' },
    { id: ToolType.FB_AD_COPY, name: 'Ad Copywriter' },
    { id: ToolType.FB_HEADLINE_GEN, name: 'Headline Gen' },
    { id: ToolType.FB_POST_IDEAS, name: 'Content Strategy' },
  ];

  const handlePlatformChange = (p: PlatformType) => {
    setActivePlatform(p);
    if (p === PlatformType.YOUTUBE) setActiveTool(ToolType.YT_SEO_HEALTH);
    if (p === PlatformType.INSTAGRAM) setActiveTool(ToolType.IG_CAPTION_GEN);
    if (p === PlatformType.TIKTOK) setActiveTool(ToolType.TT_SCRIPTS);
    if (p === PlatformType.FACEBOOK) setActiveTool(ToolType.FB_CAPTION);
    if (p === PlatformType.GROWTH) setActiveTool(ToolType.VIRAL_IDEAS);
  };

  const renderTool = () => {
    switch (activeTool) {
      case ToolType.YT_SEO_HEALTH: return <YTSEOHealth />;
      case ToolType.YT_COMPETITOR_EXTRACT: return <YTKeywordExtractor />;
      case ToolType.YT_TAGS: return <TagGenerator />;
      case ToolType.YT_KEYWORDS: return <KeywordResearch />;
      case ToolType.YT_OPTIMIZER: return <MetadataOptimizer />;
      case ToolType.YT_THUMBNAIL: return <ThumbnailDownloader />;
      case ToolType.YT_THUMBNAIL_GEN: return <YTThumbnailGenerator />;
      case ToolType.IG_CAPTION_GEN: return <InstaCaptionGenerator />;
      case ToolType.IG_CAPTION_EXTRACT: return <InstaCaptionExtractor />;
      case ToolType.IG_DOWNLOADER: return <InstaDownloader />;
      case ToolType.TT_SCRIPTS: return <TikTokScripts />;
      case ToolType.TT_HASHTAGS: return <TikTokHashtags />;
      case ToolType.TT_CAPTION_EXTRACT: return <TikTokCaptionExtractor />;
      case ToolType.TT_HOOK_GEN: return <TikTokHookGenerator />;
      case ToolType.FB_CAPTION: return <FacebookCaptions />;
      case ToolType.FB_AD_COPY: return <FacebookAdCopy />;
      case ToolType.FB_POST_IDEAS: return <FacebookPostIdeas />;
      case ToolType.FB_HEADLINE_GEN: return <FacebookHeadlineGenerator />;
      case ToolType.VIRAL_IDEAS: return <ViralIdeas />;
      default: return <YTSEOHealth />;
    }
  };

  return (
    <Layout>
      <section className="relative pt-24 pb-20 text-center px-4">
        <div className="max-w-4xl mx-auto">
          <div className="inline-flex items-center px-4 py-1.5 mb-8 bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-full">
            <span className="flex h-2 w-2 rounded-full bg-brand-500 mr-3"></span>
            <span className="text-[10px] font-bold uppercase tracking-widest text-slate-500">Ms Pro Tools</span>
          </div>
          
          <h1 className="text-5xl sm:text-7xl font-extrabold text-slate-900 dark:text-white mb-6 tracking-tight">
            Scale your <span className="text-brand-600 dark:text-brand-500">Creative Edge.</span>
          </h1>
          
          <p className="max-w-2xl mx-auto text-lg text-slate-500 dark:text-slate-400 mb-16 font-medium leading-relaxed">
            AI-powered instruments for content optimization, keyword extraction, and strategic growth. No clutter, just professional-grade performance.
          </p>

          <div className="bg-slate-200/50 dark:bg-slate-900/50 p-1.5 rounded-2xl inline-flex flex-wrap justify-center gap-1 mb-16 border border-slate-200 dark:border-slate-800 shadow-sm">
            {platforms.map((p) => (
              <button
                key={p.id}
                onClick={() => handlePlatformChange(p.id)}
                className={`flex items-center space-x-3 px-8 py-3.5 rounded-xl text-xs font-bold uppercase tracking-widest transition-all ${
                  activePlatform === p.id 
                    ? `bg-white dark:bg-slate-800 text-slate-900 dark:text-white shadow-sm border border-slate-200 dark:border-slate-700` 
                    : 'bg-transparent text-slate-400 dark:text-slate-500 hover:text-brand-600 dark:hover:text-brand-400'
                }`}
              >
                <span>{p.icon}</span>
                <span>{p.name}</span>
              </button>
            ))}
          </div>

          <div className="flex flex-wrap justify-center gap-3">
            {(
              activePlatform === PlatformType.YOUTUBE ? youtubeTools : 
              activePlatform === PlatformType.INSTAGRAM ? instagramTools : 
              activePlatform === PlatformType.TIKTOK ? tiktokTools : 
              activePlatform === PlatformType.FACEBOOK ? facebookTools : 
              []
            ).map((t) => (
              <button
                key={t.id}
                onClick={() => setActiveTool(t.id)}
                className={`px-6 py-3 rounded-xl text-[10px] font-bold uppercase tracking-widest transition-all border ${
                  activeTool === t.id 
                    ? 'bg-brand-600 text-white border-brand-600 shadow-lg shadow-brand-500/20' 
                    : 'bg-white dark:bg-slate-900 text-slate-500 dark:text-slate-400 border-slate-200 dark:border-slate-800 hover:border-brand-600 dark:hover:border-brand-500'
                }`}
              >
                {t.name}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="animate-in fade-in zoom-in-95 duration-700">
            {renderTool()}
          </div>
        </div>
      </section>

      <section className="py-32 border-t border-slate-200 dark:border-slate-900">
        <div className="max-w-7xl mx-auto px-8">
           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
             {[
               { title: 'Metadata Logic', desc: 'Secure technical recovery for cross-platform assets.', icon: '⚡' },
               { title: 'Neural Models', desc: 'Gemini-powered analysis trained on modern ranking shifts.', icon: '🧠' },
               { title: 'Data Sovereignty', desc: 'Zero persistent storage of user inputs or meta data.', icon: '🛡️' },
               { title: 'Engagement Speed', desc: 'Precision metrics for growth velocity and CTR.', icon: '📊' }
             ].map((item, i) => (
               <div key={i} className="flex flex-col text-left group">
                  <div className="w-12 h-12 bg-slate-100 dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 flex items-center justify-center text-xl mb-6 group-hover:bg-brand-600 group-hover:text-white transition-all">
                    {item.icon}
                  </div>
                  <h4 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-widest mb-3">{item.title}</h4>
                  <p className="text-slate-500 dark:text-slate-400 text-sm font-medium leading-relaxed">{item.desc}</p>
               </div>
             ))}
           </div>
        </div>
      </section>
    </Layout>
  );
};

export default App;