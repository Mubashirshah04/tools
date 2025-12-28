export interface VideoMetadata {
  title: string;
  description: string;
  tags: string[];
}

export interface KeywordResult {
  keyword: string;
  difficulty: 'Low' | 'Medium' | 'High';
  relevance: number;
}

export interface ThumbnailSet {
  maxres: string;
  hq: string;
  mq: string;
  default: string;
}

export enum PlatformType {
  YOUTUBE = 'youtube',
  INSTAGRAM = 'instagram',
  TIKTOK = 'tiktok',
  FACEBOOK = 'facebook',
  GROWTH = 'growth'
}

export enum ToolType {
  // YouTube
  YT_TAGS = 'yt_tags',
  YT_KEYWORDS = 'yt_keywords',
  YT_OPTIMIZER = 'yt_optimizer',
  YT_COMPETITOR_EXTRACT = 'yt_competitor_extract',
  YT_SEO_HEALTH = 'yt_seo_health',
  YT_THUMBNAIL = 'yt_thumbnail',
  YT_THUMBNAIL_GEN = 'yt_thumbnail_gen',
  // Instagram
  IG_CAPTION_GEN = 'ig_caption_gen',
  IG_CAPTION_EXTRACT = 'ig_caption_extract',
  IG_DOWNLOADER = 'ig_downloader',
  // TikTok
  TT_SCRIPTS = 'tt_scripts',
  TT_HASHTAGS = 'tt_hashtags',
  TT_CAPTION_EXTRACT = 'tt_caption_extract',
  TT_HOOK_GEN = 'tt_hook_gen',
  // Facebook
  FB_CAPTION = 'fb_caption',
  FB_AD_COPY = 'fb_ad_copy',
  FB_POST_IDEAS = 'fb_post_ideas',
  FB_HEADLINE_GEN = 'fb_headline_gen',
  // Global Growth
  VIRAL_IDEAS = 'viral_ideas'
}