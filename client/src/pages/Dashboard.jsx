import { useEffect, useState } from 'react';

import { formatCreatedAt } from '../utils/formatCreatedAt';
import { useAuth } from '../context/AuthContext';
import { usePosts } from '../context/PostsContext';

import { Wrapper } from '../layout/Wrapper';
import Loader from '../components/UI/Loader';

import { FiUpload, FiEdit2, FiTrash2, FiPlusCircle, FiUsers, FiUserCheck } from 'react-icons/fi';

const Dashboard = () => {
  const { user, users, fetchallusers, uploadAvatar, loading: authLoading, logout } = useAuth();
  const { posts, fetchPosts, addPost, editPost, deletePost, postLoading } = usePosts();

  // Stav pro novou poznámku
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [postImage, setPostImage] = useState(null);

  // Stav pro editaci existující poznámky
  const [editingId, setEditingId] = useState(null);
  const [editTitle, setEditTitle] = useState('');
  const [editContent, setEditContent] = useState('');
  const [editImage, setEditImage] = useState(null);

  useEffect(() => {
    if (user) {
      fetchallusers();
      fetchPosts();
    }
  }, [user]);

  const handleAvatarChange = async (e) => {
    const file = e.target.files[0];
    if (file) {
      await uploadAvatar(file);
      await fetchPosts();
    }
  };

  const handleCreatePost = async (e) => {
    e.preventDefault();
    if (!title.trim() || !content.trim()) return;

    const formData = new FormData();
    formData.append('title', title);
    formData.append('content', content);
    if (postImage) {
      formData.append('image', postImage);
    }

    const success = await addPost(formData);
    if (success) {
      setTitle('');
      setContent('');
      setPostImage(null);
      e.target.reset();
    }
  };

  const startEditing = (post) => {
    setEditingId(post._id);
    setEditTitle(post.title);
    setEditContent(post.content);
    setEditImage(null);
  };

  const handleUpdatePost = async (e, id) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append('title', editTitle);
    formData.append('content', editContent);
    if (editImage) {
      formData.append('image', editImage);
    }

    const success = await editPost(id, formData);
    if (success) {
      setEditingId(null);
    }
  };

  if (authLoading || !user) {
    return <div style={{ padding: '2rem' }}><Loader text="Načítám uživatelský profil..." /></div>;
  }

  return (
    <Wrapper>
        <div style={{ maxWidth: '1000px', margin: '0 auto', fontFamily: 'sans-serif' }}>
          {/* 1. LOGGED-IN USER PROFILE */}
          <section style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '20px', border: '1px dashed #999', borderRadius: '8px', marginBottom: '30px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
              <img
                src={user.image || 'https://placeholder.com'}
                alt={user.name}
                style={{ width: '80px', height: '80px', borderRadius: '50%', objectFit: 'cover' }}
              />
              <div>
                <h2 style={{ margin: '0 0 5px 0' }}>{user.name} {user.surname}</h2>
                <p style={{ width: '100%', margin: '0 0 5px 0', color: '#555' }}>Email: {user.email} | Age: {user.age}</p>
                <label style={{ fontSize: '13px', color: '#0066cc', cursor: 'pointer' }}>
                  Change profile picture
                  <input type="file" accept="image/*" onChange={handleAvatarChange} style={{ display: 'none' }} />
                </label>
              </div>
            </div>
          </section>

          {/* 2. ADD NEW NOTE */}
          <section style={{ padding: '20px', border: '1px solid #ddd', borderRadius: '8px', marginBottom: '30px' }}>
            <h1>Add New Note</h1>
            <form onSubmit={handleCreatePost} style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <input
                type="text"
                placeholder="Note title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
                style={{ padding: '8px' }}
              />
              <textarea
                placeholder="Note content..."
                value={content}
                onChange={(e) => setContent(e.target.value)}
                required
                rows={3}
                style={{ padding: '8px' }}
              />
              <input
                type="file"
                accept="image/*"
                onChange={(e) => setPostImage(e.target.files[0])}
              />
              <button type="submit" disabled={postLoading} style={{ padding: '10px', cursor: 'pointer', width: '160px' }}>
                {postLoading ? 'Saving...' : 'Add Note'}
              </button>
            </form>
          </section>

          {/* 3. COMMUNITY NOTES LIST (EDIT AND DELETE ONLY FOR AUTHOR) */}
          <section style={{ marginBottom: '40px' }}>
            <h3>Community Notes ({posts.length})</h3>
            <div style={{ display: 'grid', gap: '15px' }}>
              {posts.map((post) => {
                const isOwner = post.autorId === user._id;

                return (
                  <div key={post._id} style={{ border: '1px solid #ddd', borderRadius: '8px', padding: '15px' }}>
                    {editingId === post._id ? (
                      /* Edit Mode */
                      <form onSubmit={(e) => handleUpdatePost(e, post._id)} style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                        <h1>Edit Note</h1>
                        <input
                          type="text"
                          value={editTitle}
                          onChange={(e) => setEditTitle(e.target.value)}
                          required
                          style={{ padding: '6px' }}
                        />
                        <textarea
                          value={editContent}
                          onChange={(e) => setEditContent(e.target.value)}
                          required
                          rows={3}
                          style={{ padding: '6px' }}
                        />
                        <input
                          type="file"
                          accept="image/*"
                          onChange={(e) => setEditImage(e.target.files[0])}
                        />
                        <div style={{ display: 'flex', gap: '10px' }}>
                          <button type="submit" disabled={postLoading} style={{ background: 'transparent', border: 'none', cursor: 'pointer' }}>Save Changes</button>
                          <button type="button" onClick={() => setEditingId(null)} style={{ background: 'transparent', border: 'none', cursor: 'pointer' }}>Cancel</button>
                        </div>
                      </form>
                    ) : (
                      /* View Mode */
                      <>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                            <img
                              src={post.autorImage || 'https://placeholder.com'}
                              alt={post.autorName}
                              style={{ width: '32px', height: '32px', borderRadius: '50%', objectFit: 'cover' }}
                            />
                            <div>
                              <strong>{post.autorName}</strong>
                              <span style={{ fontSize: '12px', color: '#666', marginLeft: '8px' }}>
                                ({post.autorEmail}, {post.autorAge} years)
                              </span>
                            </div>
                          </div>
                        </div>

                        <h4 style={{ margin: '0 0 8px 0' }}>{post.title}</h4>
                        <p style={{ margin: '0 0 10px 0', whiteSpace: 'pre-wrap' }}>{post.content}</p>
                        {/* Buttons are rendered only for the post author */}
                        {post.image && (
                          <img
                            src={post.image}
                            alt={post.title}
                            style={{ maxWidth: '100%', maxHeight: '300px', borderRadius: '6px' }}
                          />
                        )}
                        {isOwner && (
                          <div style={{ display: 'flex', gap: '8px' }}>
                            <button onClick={() => startEditing(post)} style={{ background: 'transparent', border: 'none', cursor: 'pointer' }}>Edit</button>
                            <button onClick={() => deletePost(post._id)} style={{ background: 'transparent', border: 'none', cursor: 'pointer' }}>Delete</button>
                          </div>
                        )}
                      </>
                    )}
                  </div>
                );
              })}
            </div>
          </section> 
          {/* 4. REGISTERED USERS DIRECTORY */}
          <section>
            <h3>Registered Users ({users.length})</h3>
            <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
              <thead>
                <tr style={{ borderBottom: '2px solid #ddd' }}>
                  <th style={{ padding: '8px' }}>Photo</th>
                  <th style={{ padding: '8px' }}>Full Name</th>
                  <th style={{ padding: '8px' }}>Email</th>
                  <th style={{ padding: '8px' }}>Age</th>
                </tr>
              </thead>
              <tbody>
                {users.map((u) => (
                  <tr key={u._id} style={{ borderBottom: '1px solid #eee' }}>
                    <td style={{ padding: '8px' }}>
                      <img
                        src={u.image || 'https://placeholder.com'}
                        alt={u.name}
                        style={{ width: '40px', height: '40px', borderRadius: '50%', objectFit: 'cover' }}
                      />
                    </td>
                    <td style={{ padding: '8px' }}>{u.name} {u.surname}</td>
                    <td style={{ padding: '8px' }}>{u.email}</td>
                    <td style={{ padding: '8px' }}>{u.age}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </section>
        </div>
    </Wrapper>
  );
};

export default Dashboard;
