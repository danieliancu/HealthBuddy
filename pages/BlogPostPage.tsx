import React from 'react';
import { useParams, NavLink } from 'react-router-dom';
import { blogPosts } from '../data/blogData';

const BlogPostPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const post = blogPosts.find(p => p.slug === slug);

  if (!post) {
    return (
        <div className="text-center py-20">
            <h1 className="text-2xl font-bold">Articolul nu a fost găsit</h1>
            <NavLink to="/blog" className="text-primary hover:underline mt-4 inline-block">Înapoi la blog</NavLink>
        </div>
    );
  }

  return (
    <div className="bg-surface py-16 sm:py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl mx-auto">
                <div className="text-center">
                    <p className="text-base font-semibold text-primary tracking-wide uppercase">{post.category}</p>
                    <h1 className="mt-2 block text-3xl text-center leading-8 font-extrabold tracking-tight text-on-surface sm:text-4xl">
                        {post.title}
                    </h1>
                </div>

                <img className="mt-8 rounded-lg shadow-lg w-full object-cover" style={{maxHeight: '400px'}} src={post.imageUrl} alt={post.title} />

                <div className="mt-8 prose prose-lg dark:prose-invert max-w-none">
                     {post.content}
                </div>
                
                 <div className="mt-12 border-t border-slate-200 dark:border-slate-700 pt-8 text-center">
                     <NavLink to="/blog" className="text-primary hover:text-primary-dark font-semibold">
                        &larr; Înapoi la toate articolele
                     </NavLink>
                 </div>
            </div>
        </div>
    </div>
  );
};

export default BlogPostPage;