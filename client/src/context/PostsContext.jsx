import { createContext, useContext, useState } from 'react';
import { useApp } from './AppContext';

const PostContext = createContext();

const API_URL = (import.meta.env.VITE_API_URL || 'http://localhost:5000').replace(/\/$/, '');
const POSTS_API_URL = `${API_URL}/api/posts`;

const PostProvider = ({ children }) => {
  const { showToast, showError } = useApp();
  
  const [posts, setPosts] = useState([]);
  const [singlePost, setSinglePost] = useState(null);
  const [postLoading, setPostLoading] = useState(false);

  const parseResponse = async (res) => {
    const text = await res.text();
    try {
      return text ? JSON.parse(text) : {};
    } catch {
      console.error('Server nevrátil JSON, ale:', text);
      throw new Error(`Chyba serveru (${res.status}): Neplatná odpověď.`);
    }
  };

  // fetchPosts
  const fetchPosts = async () => {
    setPostLoading(true);
    try {
      const res = await fetch(`${POSTS_API_URL}`, {
        method: 'GET',
        credentials: 'include',
      });
      const data = await parseResponse(res);
      if (!res.ok) throw new Error(data.message || 'Unable to load posts.');
      setPosts(data);
    } catch (err) {
      toast.error(err.message);
    } finally {
      setPostLoading(false);
    }
  };

  // fetchPost
  const fetchPost = async (id) => {
    setPostLoading(true);
    try {
      const res = await fetch(`${POSTS_API_URL}/${id}`, {
        method: 'GET',
        credentials: 'include',
      });
      const data = await parseResponse(res);
      if (!res.ok) throw new Error(data.message || 'Unable to load post.');
      setSinglePost(data);
      return data;
    } catch (err) {
      toast.error(err.message);
      return null;
    } finally {
      setPostLoading(false);
    }
  };

  // addPost
  const addPost = async (payload) => {
    setPostLoading(true);
    try {
      const isFormData = payload instanceof FormData;
      const res = await fetch(`${POSTS_API_URL}`, {
        method: 'POST',
        credentials: 'include',
        headers: isFormData ? undefined : { 'Content-Type': 'application/json' },
        body: isFormData ? payload : JSON.stringify(payload),
      });

      const data = await parseResponse(res);
      if (!res.ok) throw new Error(data.message || 'Failed to add post.');

      setPosts((prev) => [data, ...prev]);
      showToast('postsuccess', 'Note added successfully.');
      return true;
    } catch (err) {
      toast.error(err.message);
      return false;
    } finally {
      setPostLoading(false);
    }
  };

  // editPost
  const editPost = async (id, payload) => {
    setPostLoading(true);
    try {
      const isFormData = payload instanceof FormData;
      const res = await fetch(`${POSTS_API_URL}/${id}`, {
        method: 'PUT',
        credentials: 'include',
        headers: isFormData ? undefined : { 'Content-Type': 'application/json' },
        body: isFormData ? payload : JSON.stringify(payload),
      });

      const data = await parseResponse(res);
      if (!res.ok) throw new Error(data.message || 'Failed to edit post.');

      setPosts((prev) => prev.map((post) => (post._id === id ? data : post)));
      showToast('postsuccess', 'Note updated successfully.');
      return true;
    } catch (err) {
      toast.error(err.message);
      return false;
    } finally {
      setPostLoading(false);
    }
  };

  // deletePost
  const deletePost = async (id) => {
    try {
      const res = await fetch(`${POSTS_API_URL}/${id}`, {
        method: 'DELETE',
        credentials: 'include',
      });

      const data = await parseResponse(res);
      if (!res.ok) throw new Error(data.message || 'Failed to delete post.');

      setPosts((prev) => prev.filter((post) => post._id !== id));
      showToast('postsuccess', 'Note deleted successfully.');
      return true;
    } catch (err) {
      toast.error(err.message);
      return false;
    }
  };

  return (
    <PostContext.Provider
      value={{
        posts,
        singlePost,
        postLoading,
        fetchPosts,
        fetchPost,
        addPost,
        editPost,
        deletePost,
      }}
    >
      {children}
    </PostContext.Provider>
  );
};

export default PostProvider;

export const usePosts = () => useContext(PostContext);
