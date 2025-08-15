import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import BlogService, { type Blog, type BlogData } from '../../service/blog.service';
import BlogForm from '../blog/BlogForm';
import MainLayout from '../../layout/MainLayout';

const CreateBlogPage: React.FC = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const navigate = useNavigate();

  const handleSubmit = async (data: BlogData) => {
    setIsSubmitting(true);
    setError(null);
    
    try {
      const response = await BlogService.createBlog(data);
      
      if (response.success) {
        const blog = response.data as Blog;
        navigate(`/blogs/${blog._id}`);
      } else {
        setError(response.message || 'Failed to create blog');
      }
    } catch (err) {
      setError('An unexpected error occurred');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <MainLayout>
      <div className="py-6">
        <div className="max-w-3xl mx-auto">
          <BlogForm
            onSubmit={handleSubmit}
            isSubmitting={isSubmitting}
            error={error}
            submitButtonText="Create Blog"
          />
        </div>
      </div>
    </MainLayout>
  );
};

export default CreateBlogPage;
