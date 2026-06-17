import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'


function Admin() {
  const [posts, setPosts] = useState([])

  const [nuevoPost, setNuevoPost] = useState({
    title: '',
    content: '',
    category: '',
    region: '',
    image: '',
    descripcion: ''
  })

  const [postEditando, setPostEditando] = useState(null)

  const navigate = useNavigate()

useEffect(() => {
  if (localStorage.getItem('autenticado') !== 'true') {
    navigate('/login')
  }
}, [])

  useEffect(() => {
    fetch('https://6a146e556c7db8aac054844f.mockapi.io/api/posts')
      .then(res => res.json())
      .then(data => setPosts(data))
  }, [])

  const handleDelete = (id) => {
    fetch(`https://6a146e556c7db8aac054844f.mockapi.io/api/posts/${id}`, {
      method: 'DELETE'
    })
      .then(() => setPosts(posts.filter(post => post.id !== id)))
  }
  const handleCreate = (e) => {
    e.preventDefault()
    fetch('https://6a146e556c7db8aac054844f.mockapi.io/api/posts', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(nuevoPost)
    })
      .then(res => res.json())
      .then(data => {
        setPosts([...posts, data])
        setNuevoPost({ title: '', content: '', category: '', region: '', image: '', descripcion: '' })
      })
  }

  const handleUpdate = (e) => {
    e.preventDefault()
    fetch(`https://6a146e556c7db8aac054844f.mockapi.io/api/posts/${postEditando.id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(postEditando)
    })
      .then(res => res.json())
      .then(data => {
        setPosts(posts.map(post => String(post.id) === String(data.id) ? data : post))
        setPostEditando(null)
      })
  }
  return (
  <div className="admin-page">
    <div className="admin-header">
      <h1 className="admin-title">Panel de Administración</h1>
      <button className="admin-logout" onClick={() => {
        localStorage.removeItem('autenticado')
        navigate('/login')
      }}>
        Cerrar sesión
      </button>
    </div>

    {postEditando && (
      <div className="admin-form-section">
        <h2 className="admin-form-title">Editando post</h2>
        <form onSubmit={handleUpdate} className="admin-form">
          <input className="admin-input" value={postEditando.title} onChange={e => setPostEditando({...postEditando, title: e.target.value})} placeholder="Título" />
          <input className="admin-input" value={postEditando.region} onChange={e => setPostEditando({...postEditando, region: e.target.value})} placeholder="Región" />
          <input className="admin-input" value={postEditando.category} onChange={e => setPostEditando({...postEditando, category: e.target.value})} placeholder="Categoría" />
          <input className="admin-input" value={postEditando.image} onChange={e => setPostEditando({...postEditando, image: e.target.value})} placeholder="Imagen URL" />
          <textarea className="admin-textarea" value={postEditando.descripcion} onChange={e => setPostEditando({...postEditando, descripcion: e.target.value})} placeholder="Descripción" />
          <textarea className="admin-textarea" value={postEditando.content} onChange={e => setPostEditando({...postEditando, content: e.target.value})} placeholder="Contenido" />
          <div className="admin-form-btns">
            <button type="submit" className="btn-guardar">Guardar cambios</button>
            <button type="button" className="btn-cancelar" onClick={() => setPostEditando(null)}>Cancelar</button>
          </div>
        </form>
      </div>
    )}

    <div className="admin-form-section">
      <h2 className="admin-form-title">Nuevo post</h2>
      <form onSubmit={handleCreate} className="admin-form">
        <input className="admin-input" placeholder="Título" value={nuevoPost.title} onChange={e => setNuevoPost({...nuevoPost, title: e.target.value})} />
        <input className="admin-input" placeholder="Región" value={nuevoPost.region} onChange={e => setNuevoPost({...nuevoPost, region: e.target.value})} />
        <input className="admin-input" placeholder="Categoría" value={nuevoPost.category} onChange={e => setNuevoPost({...nuevoPost, category: e.target.value})} />
        <input className="admin-input" placeholder="Imagen (URL)" value={nuevoPost.image} onChange={e => setNuevoPost({...nuevoPost, image: e.target.value})} />
        <textarea className="admin-textarea" placeholder="Descripción" value={nuevoPost.descripcion} onChange={e => setNuevoPost({...nuevoPost, descripcion: e.target.value})} />
        <textarea className="admin-textarea" placeholder="Contenido" value={nuevoPost.content} onChange={e => setNuevoPost({...nuevoPost, content: e.target.value})} />
        <button type="submit" className="btn-guardar">Crear post</button>
      </form>
    </div>

    <div className="admin-form-section">
      <h2 className="admin-form-title">Posts existentes</h2>
      <ul className="admin-list">
        {posts.map(post => (
          <li key={post.id} className="admin-list-item">
            <span className="admin-post-title">{post.title}</span>
            <div className="admin-post-btns">
              <button className="btn-editar" onClick={() => setPostEditando(post)}>Editar</button>
              <button className="btn-eliminar" onClick={() => handleDelete(post.id)}>Eliminar</button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  </div>
)
}

export default Admin 