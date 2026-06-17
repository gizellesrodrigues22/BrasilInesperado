import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'

function PostDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [post, setPost] = useState(null)

  useEffect(() => {
    fetch(`https://6a146e556c7db8aac054844f.mockapi.io/api/posts/${id}`)
      .then(res => res.json())
      .then(data => setPost(data))
  }, [id])

  if (!post) return <h2 style={{textAlign:'center', padding:'60px'}}>Cargando...</h2>

  return (
    <div className="detail-page">
      <div className="detail-hero">
        <img src={post.image} alt={post.title} className="detail-img" />
        <div className="detail-hero-overlay">
          <span className="card-category">{post.category}</span>
          <h1>{post.title}</h1>
          <p className="detail-region">📍 {post.region}</p>
        </div>
      </div>

      <div className="detail-body">
        <p className="detail-descripcion">{post.descripcion}</p>
        <p className="detail-descripcion">{post.content}</p>
        <button className="detail-back" onClick={() => navigate('/posts')}>
          ← Volver a Regiones
        </button>
      </div>
    </div>
  )
}

export default PostDetail