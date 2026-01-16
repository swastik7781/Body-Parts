import React from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Calendar, User } from 'lucide-react';

interface BlogPageProps {
  onNavigate: (page: string) => void;
}

export const BlogPage: React.FC<BlogPageProps> = ({ onNavigate }) => {
  const blogPosts = [
    {
      id: 1,
      title: "The Future of Body Parts",
      excerpt: "Exploring innovations in the body parts industry...",
      author: "Swastik",
      date: "2024-01-15",
      readTime: "5 min read"
    },
    {
      id: 2,
      title: "How to Choose the Right Hair",
      excerpt: "A comprehensive guide to selecting perfect hair...",
      author: "Sribatsa Team",
      date: "2024-01-10",
      readTime: "3 min read"
    },
    {
      id: 3,
      title: "Hand Care Tips",
      excerpt: "Essential tips for maintaining your hand collection...",
      author: "Expert Team",
      date: "2024-01-05",
      readTime: "4 min read"
    },
  ];

  return (
    <div className="min-h-screen py-12 px-4">
      <div className="max-w-6xl mx-auto">
        <motion.div
          className="text-center mb-12"
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
        >
          <h1 className="text-4xl md:text-5xl font-serif font-bold mb-4">Blog</h1>
          <p className="text-xl text-gray-600">Latest news and insights</p>
        </motion.div>

        <motion.div
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          {blogPosts.map((post, index) => (
            <motion.div
              key={post.id}
              initial={{ y: 50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -10 }}
            >
              <Card className="overflow-hidden hover:shadow-xl transition-shadow cursor-pointer">
                <div className="h-48 bg-gradient-to-br from-gray-100 to-gray-200"></div>
                <CardContent className="p-6">
                  <h3 className="text-xl font-serif font-bold mb-2">{post.title}</h3>
                  <p className="text-gray-600 mb-4">{post.excerpt}</p>
                  <div className="flex items-center justify-between text-sm text-gray-500">
                    <div className="flex items-center gap-2">
                      <User className="w-4 h-4" />
                      <span>{post.author}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Calendar className="w-4 h-4" />
                      <span>{post.readTime}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </div>
  );
};