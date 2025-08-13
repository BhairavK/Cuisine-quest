// PostRecipe.jsx
import React, { useState } from 'react';
import './PostRecipe.css'; 
import { useAppContext } from '../context/AppContext';

const PostRecipe = () => {

    const { user } = useAppContext();

  const [title, setTitle] = useState('');
  const [ingredients, setIngredients] = useState('');
  const [instructions, setInstructions] = useState('');
  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState(null);
  const [tags, setTags] = useState('');
  const [tagList, setTagList] = useState([]);


    if (!user) {
    return (
      <div style={{ padding: '40px', textAlign: 'center' }}>
        <h2>Please log in to post a recipe</h2>
      </div>
    );
  }


  const handleImageChange = (e) => {
    const file = e.target.files[0];
    setImage(file);
    setPreview(URL.createObjectURL(file));
  };

  const handleSubmit = async (e) => {
  e.preventDefault();

  const formData = new FormData();
  formData.append('title', title);
  formData.append('ingredients', ingredients);
  formData.append('instructions', instructions);
  formData.append('image', image);
  formData.append('tags', JSON.stringify(tagList));

  try {
    const res = await fetch('http://localhost:5000/api/recipes', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${user?.token || ''}` // if using JWT
      },
      body: formData
    });

    const data = await res.json();

    if (res.ok) {
      alert('✅ Recipe posted successfully!');
      // Clear form
      setTitle('');
      setIngredients('');
      setInstructions('');
      setImage(null);
      setPreview(null);
      setTags('');
      setTagList([]);
    } else {
      alert(data.message || '❌ Failed to post recipe.');
    }
  } catch (error) {
    console.error('Error posting recipe:', error);
    alert('⚠️ Something went wrong!');
  }
};

  return (
    <div className="post-container">
      <form className="post-form" onSubmit={handleSubmit}>
        <h2>Share Your Recipe</h2>

        <label>Title:</label>
        <input
          type="text"
          placeholder="e.g. Spicy Paneer Wrap"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />

        <label>Ingredients:</label>
        <textarea
          placeholder="List ingredients here..."
          value={ingredients}
          onChange={(e) => setIngredients(e.target.value)}
          rows={4}
          required
        />

        <label>Procedure:</label>
        <textarea
          placeholder="Step-by-step instructions..."
          value={instructions}
          onChange={(e) => setInstructions(e.target.value)}
          rows={6}
          required
        />

        <label>Upload a Snapshot:</label>
        <input type="file" accept="image/*" onChange={handleImageChange} />

        {preview && (
          <div className="image-preview">
            <p>Preview:</p>
            <img src={preview} alt="Recipe" />
          </div>
        )}
        <label>Tags:</label>
        <input
        type="text"
        placeholder="e.g. spicy, vegan, quick"
        value={tags}
        onChange={(e) => setTags(e.target.value)}
        onBlur={() => {
            const splitTags = tags.split(',').map(tag => tag.trim()).filter(tag => tag !== '');
            setTagList(splitTags);
        }}
        />

        {tagList.length > 0 && (
        <div className="tag-preview">
            {tagList.map((tag, index) => (
            <span key={index} className="tag">{tag}</span>
            ))}
        </div>
        )}

        <button type="submit" className="btn-submit">Post Recipe</button>
      </form>
    </div>
  );
};

export default PostRecipe;
