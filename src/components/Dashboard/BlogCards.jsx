import React from 'react';
import { useSelector } from 'react-redux';
import { ArrowRight } from 'lucide-react';

const BlogCards = () => {
  const { blogPosts } = useSelector(state => state.dashboard);

  const categoryColors = {
    'Technology': '#eff6ff',
    'Development': '#f0fdf4',
    'Design': '#fef7cd'
  };

  const categoryTextColors = {
    'Technology': '#1d4ed8',
    'Development': '#15803d',
    'Design': '#854d0e'
  };

  return (
    <div style={{ background: 'white', padding: '24px', borderRadius: '16px', border: '1px solid #e5e7eb' }}>
      <h2 style={{ fontSize: '18px', fontWeight: '600', color: '#1f2937', marginBottom: '24px' }}>
        Latest Articles
      </h2>
      
      <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
        {blogPosts.map((post) => (
          <div
            key={post.id}
            style={{
              padding: '20px',
              border: '1px solid #e5e7eb',
              borderRadius: '12px'
            }}
          >
            <span
              style={{
                display: 'inline-block',
                padding: '4px 12px',
                background: categoryColors[post.category] || '#eff6ff',
                color: categoryTextColors[post.category] || '#15BE6A',
                borderRadius: '20px',
                fontSize: '12px',
                fontWeight: '500',
                marginBottom: '12px'
              }}
            >
              {post.category}
            </span>
            <h3 style={{ fontSize: '16px', fontWeight: '600', color: '#1f2937', marginBottom: '8px' }}>
              {post.title}
            </h3>
            <p style={{ color: '#6b7280', fontSize: '14px', lineHeight: '1.5', marginBottom: '16px' }}>
              {post.description}
            </p>
            <button
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                background: 'none',
                border: 'none',
                color: '#15BE6A',
                fontWeight: '500',
                fontSize: '14px',
                cursor: 'pointer',
                padding: 0
              }}
            >
              Read post
              <ArrowRight size={16} />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default BlogCards;