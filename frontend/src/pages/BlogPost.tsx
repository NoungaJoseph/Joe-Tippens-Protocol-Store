import React, { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Calendar, User, Tag, Share2 } from 'lucide-react';
import { BLOG_POSTS } from '../constants';
import SocialShare from '../components/SocialShare';
import useSEO from '../utils/useSEO';

const toIsoDate = (dateStr?: string): string | undefined => {
  if (!dateStr) return undefined;
  const parsed = new Date(dateStr);
  return Number.isNaN(parsed.getTime()) ? undefined : parsed.toISOString().split('T')[0];
};

const BlogPost: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const post = BLOG_POSTS.find(p => p.id === Number(id));

  // Scroll to top when post changes
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  const postImage = post?.image
    ? post.image.startsWith('http')
      ? post.image
      : `https://pureprotocols.com${post.image.startsWith('/') ? '' : '/'}${post.image}`
    : 'https://pureprotocols.com/logo-v2.png';

  const isoDate = toIsoDate(post?.date);

  const articleSchema = post ? {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.excerpt,
    image: [postImage],
    ...(isoDate ? { datePublished: isoDate, dateModified: isoDate } : {}),
    author: {
      '@type': post.author === 'PureProtocol Editorial Team' ? 'Organization' : 'Person',
      name: post.author || 'PureProtocol Medical Team'
    },
    publisher: {
      '@type': 'Organization',
      name: 'PureProtocol Store',
      logo: {
        '@type': 'ImageObject',
        url: 'https://pureprotocols.com/logo-v2.png'
      }
    },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': `https://pureprotocols.com/blog/${post.id}`
    }
  } : undefined;

  useSEO({
    title: post ? post.title : 'Article Not Found',
    description: post ? post.excerpt : undefined,
    canonical: post ? `/blog/${post.id}` : undefined,
    image: postImage,
    type: 'article',
    keywords: post ? `${post.title}, ${post.category}, health article, PureProtocol` : undefined,
    noIndex: !post,
    jsonLd: articleSchema,
  });

  if (!post) {
    return (
        <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 p-4">
            <h1 className="text-3xl font-bold text-gray-900 mb-4">Article Not Found</h1>
            <Link to="/blog" className="text-emerald-600 hover:underline flex items-center gap-2">
                <ArrowLeft size={20} /> Back to Blog
            </Link>
        </div>
    );
  }

  return (
    <div className="bg-white min-h-screen pt-24 pb-16">
      
      {/* Hero Image */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 mb-8">
         <Link to="/blog" className="inline-flex items-center text-gray-500 hover:text-emerald-600 mb-6 transition-colors font-medium">
          <ArrowLeft size={18} className="mr-2" /> Back to Health Hub
        </Link>
        
        <div className="relative overflow-hidden aspect-video bg-[#f4f8f4]">
            <img 
                src={post.image} 
                alt={post.title} 
                className="absolute inset-0 w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent"></div>
            <div className="absolute bottom-0 left-0 p-8 text-white">
                <span className="text-white text-xs font-bold uppercase tracking-[0.18em] mb-4 inline-block">
                    {post.category}
                </span>
                <h1 className="text-3xl md:text-5xl font-bold font-serif leading-tight mb-4">{post.title}</h1>
                <div className="flex flex-wrap items-center gap-6 text-sm text-gray-200">
                    <span className="flex items-center gap-2"><Calendar size={16} /> {post.date}</span>
                    <span className="flex items-center gap-2"><User size={16} /> {post.author}</span>
                </div>
            </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            
            {/* Main Content */}
            <article className="lg:col-span-8 py-4">
                 <div className="prose prose-lg prose-emerald max-w-none text-gray-700 leading-relaxed" dangerouslySetInnerHTML={{ __html: post.content }}></div>
                 
                 <div className="mt-12 pt-8 border-t border-gray-100">
                    <div className="flex items-center gap-2 text-gray-500 mb-4">
                        <Tag size={18} /> <span className="font-semibold">Tags:</span>
                    </div>
                    <div className="flex gap-2 flex-wrap">
                        {['Health', 'Wellness', post.category, 'Medical', 'Tips'].map(tag => (
                            <span key={tag} className="px-3 py-1 bg-gray-100 text-gray-600 text-sm rounded-full">
                                #{tag}
                            </span>
                        ))}
                    </div>
                 </div>
            </article>

            {/* Sidebar */}
            <div className="lg:col-span-4 space-y-8">
                {/* Share */}
                <div className="border-t border-[#dce9e1] pt-6">
                    <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
                        <Share2 size={20} className="text-emerald-600" /> Share this article
                    </h3>
                    <SocialShare 
                        url={window.location.href} 
                        title={post.title} 
                        image={post.image}
                        className="justify-start" 
                    />
                </div>

                {/* Author Info */}
                <div className="border-t border-[#dce9e1] pt-6">
                    <h3 className="font-bold text-emerald-900 mb-2">About the Author</h3>
                    <p className="text-emerald-800 text-sm mb-4">
                        {post.author} shares practical guides and source links on the PureProtocol Health Hub. For personal medical advice, consult a qualified clinician.
                    </p>
                    <Link to="/about" className="text-emerald-600 font-bold text-sm hover:underline">
                        More about our team
                    </Link>
                </div>

                {/* Related Posts */}
                <div>
                    <h3 className="font-bold text-gray-900 mb-4 text-lg">Related Articles</h3>
                    <div className="space-y-4">
                        {BLOG_POSTS
                            .filter(p => p.id !== post.id && p.category === post.category)
                            .slice(0, 3)
                            .map(related => (
                                <Link key={related.id} to={`/blog/${related.id}`} className="flex gap-4 group">
                                    <div className="w-20 h-20 overflow-hidden shrink-0">
                                        <img src={related.image} alt={related.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform" />
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-gray-900 text-sm mb-1 group-hover:text-emerald-600 leading-snug">
                                            {related.title}
                                        </h4>
                                        <span className="text-xs text-gray-500">{related.date}</span>
                                    </div>
                                </Link>
                            ))
                        }
                    </div>
                </div>
            </div>

        </div>
      </div>
    </div>
  );
};

export default BlogPost;
