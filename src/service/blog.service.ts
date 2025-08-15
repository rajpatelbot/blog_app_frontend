import api from './api';

export interface BlogData {
  title: string;
  content: string;
}

export interface Blog {
  _id: string;
  title: string;
  content: string;
  author: {
    _id: string;
    name: string;
    email: string;
  };
  createdAt: string;
  updatedAt: string;
}

export interface BlogResponse {
  success: boolean;
  data?: Blog | Blog[];
  count?: number;
  message?: string;
}

const BlogService = {
  // Create a new blog
  createBlog: async (blogData: BlogData): Promise<BlogResponse> => {
    try {
      const response = await api.post('/blogs', blogData);
      return response.data;
    } catch (error: any) {
      return {
        success: false,
        message: error.response?.data?.message || 'Failed to create blog',
      };
    }
  },

  // Get all blogs
  getAllBlogs: async (): Promise<BlogResponse> => {
    try {
      const response = await api.get('/blogs');
      return response.data;
    } catch (error: any) {
      return {
        success: false,
        message: error.response?.data?.message || 'Failed to fetch blogs',
      };
    }
  },

  // Get blog by ID
  getBlogById: async (id: string): Promise<BlogResponse> => {
    try {
      const response = await api.get(`/blogs/${id}`);
      return response.data;
    } catch (error: any) {
      return {
        success: false,
        message: error.response?.data?.message || 'Failed to fetch blog',
      };
    }
  },

  // Update blog
  updateBlog: async (id: string, blogData: Partial<BlogData>): Promise<BlogResponse> => {
    try {
      const response = await api.put(`/blogs/${id}`, blogData);
      return response.data;
    } catch (error: any) {
      return {
        success: false,
        message: error.response?.data?.message || 'Failed to update blog',
      };
    }
  },

  // Delete blog
  deleteBlog: async (id: string): Promise<BlogResponse> => {
    try {
      const response = await api.delete(`/blogs/${id}`);
      return response.data;
    } catch (error: any) {
      return {
        success: false,
        message: error.response?.data?.message || 'Failed to delete blog',
      };
    }
  },

  // Get current user's blogs
  getMyBlogs: async (): Promise<BlogResponse> => {
    try {
      const response = await api.get('/blogs/user/me');
      return response.data;
    } catch (error: any) {
      return {
        success: false,
        message: error.response?.data?.message || 'Failed to fetch your blogs',
      };
    }
  },
};

export default BlogService;
