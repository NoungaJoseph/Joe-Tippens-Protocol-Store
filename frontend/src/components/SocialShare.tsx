import React, { useMemo, useState } from 'react';
import { Facebook, Link as LinkIcon, Mail, Send, Share2 } from 'lucide-react';

interface SocialShareProps {
  url?: string;
  title?: string;
  image?: string;
  className?: string;
}

const SocialShare: React.FC<SocialShareProps> = ({
  url = window.location.href,
  title = document.title,
  className = '',
}) => {
  const [copied, setCopied] = useState(false);
  const shareLinks = useMemo(() => {
    const encodedUrl = encodeURIComponent(url);
    const encodedTitle = encodeURIComponent(title);
    return [
      { id: 'facebook', label: 'Facebook', href: `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`, icon: <Facebook size={20} />, className: 'bg-[#1877F2] text-white' },
      { id: 'telegram', label: 'Telegram', href: `https://t.me/share/url?url=${encodedUrl}&text=${encodedTitle}`, icon: <Send size={20} />, className: 'bg-[#229ED9] text-white' },
      { id: 'email', label: 'Email', href: `mailto:?subject=${encodedTitle}&body=Check this out: ${encodedUrl}`, icon: <Mail size={20} />, className: 'bg-white text-[#334155] border border-slate-200' },
    ];
  }, [title, url]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className={`flex flex-wrap items-center justify-center gap-3 ${className}`}>
      {shareLinks.map((item) => (
        <a key={item.id} href={item.href} target={item.href.startsWith('mailto:') ? undefined : '_blank'} rel={item.href.startsWith('mailto:') ? undefined : 'noreferrer'} className={`inline-flex h-12 w-12 items-center justify-center rounded-2xl transition-transform duration-200 hover:-translate-y-1 ${item.className}`} aria-label={`Share on ${item.label}`}>
          {item.icon}
        </a>
      ))}
      <button type="button" onClick={handleCopy} className="inline-flex min-w-[144px] items-center justify-center gap-2 rounded-2xl border border-slate-200 bg-white px-5 py-3 text-sm font-bold text-slate-700 transition hover:-translate-y-1" aria-label="Copy share link">
        {copied ? <Share2 size={18} /> : <LinkIcon size={18} />}
        {copied ? 'Copied Link' : 'Copy Link'}
      </button>
    </div>
  );
};

export default SocialShare;
