import React from 'react';
import { NavLink } from 'react-router-dom';
import { blogPosts } from '../data/blogData';

const BlogListPage: React.FC = () => {
  return (
    <div className="bg-background py-16 sm:py-20 lg:py-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h1 className="text-4xl font-extrabold text-on-surface sm:text-5xl">Blogul Sănătății</h1>
          <p className="mt-4 max-w-2xl mx-auto text-xl text-on-surface-secondary">
            Găsește aici articole, sfaturi și resurse pentru a trăi o viață mai sănătoasă și echilibrată.
          </p>
        </div>

        <div className="mt-12 max-w-lg mx-auto grid gap-8 lg:grid-cols-3 lg:max-w-none">
          {blogPosts.map((post) => (
            <div key={post.title} className="flex flex-col rounded-lg shadow-lg overflow-hidden transition-transform transform hover:scale-105">
              <div className="flex-shrink-0">
                <img className="h-48 w-full object-cover" src={post.imageUrl} alt={post.title} />
              </div>
              <div className="flex-1 bg-surface p-6 flex flex-col justify-between">
                <div className="flex-1">
                  <p className="text-sm font-medium text-primary">
                    <span className="hover:underline">{post.category}</span>
                  </p>
                  <NavLink to={`/blog/${post.slug}`} className="block mt-2">
                    <p className="text-xl font-semibold text-on-surface">{post.title}</p>
                    <p className="mt-3 text-base text-on-surface-secondary">{post.summary}</p>
                  </NavLink>
                </div>
                <div className="mt-6 flex items-center">
                  <NavLink to={`/blog/${post.slug}`} className="text-base font-semibold text-primary hover:text-primary-dark">
                    Citește mai mult
                  </NavLink>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default BlogListPage;
