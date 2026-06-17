import { useState, useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import PostCard from '../components/PostCard'


function Posts() {
  const [searchParams] = useSearchParams()
  const categoriaUrl = searchParams.get('categoria') || 'Todas'
  const [categoriaActiva, setCategoriaActiva] = useState(categoriaUrl)
  const [posts, setPosts] = useState([])

  useEffect(() => {
  fetch('https://6a146e556c7db8aac054844f.mockapi.io/api/posts')
    .then(res => res.json())
    .then(data => setPosts(data))
}, [])


  const categorias = ['Todas', 'Norte', 'Nordeste', 'Centro-Oeste', 'Sudeste', 'Sul']

  const postsFiltrados = categoriaActiva === 'Todas'
    ? posts
    : posts.filter(post => post.category === categoriaActiva)

  return (
    <div className="posts-page">

      <div className="filtros">
        {categorias.map(cat => (
          <button
            key={cat}
            className={`filtro-btn ${categoriaActiva === cat ? 'activo' : ''}`}
            onClick={() => setCategoriaActiva(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="cards-grid">
        {postsFiltrados.map(post => (
          <PostCard key={post.id} post={post} />
        ))}
      </div>

    </div>
  )
}

export default Posts