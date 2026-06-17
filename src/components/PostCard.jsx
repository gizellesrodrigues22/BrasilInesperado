import { useNavigate } from 'react-router-dom'

// PostCard recibe un objeto "post" con: title, category, image, content, region
function PostCard({ post }) {
  const navigate = useNavigate()

  return (
    // El card es "relative" para que los hijos absolutos se posicionen dentro de él
    <div className="card" onClick={() => navigate(`/posts/${post.id}`)}>
      
      {/* La imagen ocupa todo el card */}
      <img src={post.image} alt={post.title} className="card-img" />

      {/* Overlay oscuro gradiente — está encima de la imagen */}
      <div className="card-overlay"></div>

      {/* Etiqueta de categoría — esquina superior izquierda */}
      <span className="card-category">{post.category}</span>

      {/* Texto abajo — título y región */}
      <div className="card-info">
        <h2 className="card-title">{post.title}</h2>
        <p className="card-region">{post.region}</p>
      </div>

    </div>
  )
}

export default PostCard