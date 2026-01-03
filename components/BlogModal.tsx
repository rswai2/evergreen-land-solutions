
import React, { useState } from 'react';

interface BlogModalProps {
  onClose: () => void;
  onSubmit: (title: string, content: string) => void;
}

const BlogModal: React.FC<BlogModalProps> = ({ onClose, onSubmit }) => {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');

  const handleSubmit = () => {
    onSubmit(title, content);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center">
      <div className="bg-white p-8 rounded-lg shadow-2xl w-full max-w-2xl">
        <h2 className="text-2xl font-bold mb-4">Create Blog Post</h2>
        <input
          type="text"
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="w-full p-2 border rounded mb-4"
        />
        <textarea
          placeholder="Content"
          value={content}
          onChange={(e) => setContent(e.target.value)}
          className="w-full p-2 border rounded mb-4 h-48"
        />
        <div className="flex justify-end space-x-4">
          <button onClick={onClose} className="text-slate-500 hover:text-slate-700">Cancel</button>
          <button onClick={handleSubmit} className="bg-action-orange text-white px-6 py-2 rounded-sm font-bold hover-action-orange">Submit</button>
        </div>
      </div>
    </div>
  );
};

export default BlogModal;
