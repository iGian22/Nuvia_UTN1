
import React, { createContext, useContext, useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import {
  BrowserRouter,
  Routes,
  Route,
  Link,
  useNavigate,
  useParams,
  useSearchParams,
  Navigate
} from 'react-router-dom';
import {
  Search,
  Plus,
  ArrowUpRight,
  Trash2,
  LogOut,
  MailCheck,
  Compass,
  Ticket,
  CalendarDays,
  Users,
  Star,
  Menu,
  X,
  Eye,
  EyeOff
} from 'lucide-react';
import { motion } from 'framer-motion';
import { api, json } from './api';
import './style.css';

const MotionLink = motion(Link);
const Auth = createContext(null);
const useAuth = () => useContext(Auth);

// =========================================
// ANIMACIONES
// =========================================

const reveal = {
  hidden: { opacity: 0, y: 35 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: 'easeOut' }
  }
};

const stagger = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.15 }
  }
};

// =========================================
// AUTENTICACIÓN
// =========================================

function Provider({ children }) {
  const [user, setUser] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('evently_user'));
    } catch {
      return null;
    }
  });

  async function login(v) {
    const d = await api('/auth/login', json('POST', v));
    localStorage.setItem('evently_token', d.token);
    localStorage.setItem('evently_user', JSON.stringify(d.user));
    setUser(d.user);
  }

  function logout() {
    localStorage.clear();
    setUser(null);
  }

  return (
    <Auth.Provider value={{ user, login, logout }}>
      {children}
    </Auth.Provider>
  );
}

function Guard({ children }) {
  return useAuth().user ? children : <Navigate to="/login" />;
}

// =========================================
// ESTRUCTURA PRINCIPAL
// =========================================

function Layout() {
  const { user, logout } = useAuth();
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    document.title = 'nüvia. — Hay un plan esperando por vos';
  }, []);

  return (
    <div className="shell">
      <motion.header
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <Link className="brand" to="/">
          nüvia<span>.</span>
        </Link>

        <nav className={menuOpen ? 'navOpen' : ''}>
          <a href="/#events" onClick={() => setMenuOpen(false)}>Eventos</a>
          <Link to="/categories" onClick={() => setMenuOpen(false)}>Categorías</Link>
          <Link to="/create" onClick={() => setMenuOpen(false)}>Crear evento</Link>
          <a href="/#about" onClick={() => setMenuOpen(false)}>Sobre nüvia</a>
        </nav>

        <button
          className="menuToggle"
          type="button"
          aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(open => !open)}
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>

        <div className="actions">
          {user ? (
            <>
              <span>{user.name}</span>
              <button className="ghost" onClick={() => { setMenuOpen(false); logout(); }}>
                <LogOut size={16} />
              </button>
              <MotionLink
                className="btn"
                to="/create"
                onClick={() => setMenuOpen(false)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.96 }}
              >
                <Plus size={16} /> Crear evento
              </MotionLink>
            </>
          ) : (
            <>
              <Link className="ghost" to="/login" onClick={() => setMenuOpen(false)}>
                Iniciar sesión
              </Link>
              <MotionLink
                className="btn"
                to="/register"
                onClick={() => setMenuOpen(false)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.96 }}
              >
                Registrarse
              </MotionLink>
            </>
          )}
        </div>
      </motion.header>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<AuthPage />} />
        <Route path="/register" element={<AuthPage register />} />
        <Route path="/verify-email" element={<Verify />} />
        <Route path="/events/:id" element={<Detail />} />

        <Route
          path="/create"
          element={
            <Guard>
              <Create />
            </Guard>
          }
        />

        <Route
          path="/events/:id/edit"
          element={
            <Guard>
              <Edit />
            </Guard>
          }
        />

        <Route
          path="/categories"
          element={
            <Guard>
              <Categories />
            </Guard>
          }
        />

        <Route
          path="*"
          element={
            <div className="empty">
              <h2>No encontramos esa página</h2>
              <Link to="/">Volver</Link>
            </div>
          }
        />
      </Routes>

      <footer>
        <b>nüvia<span>.</span></b>
        <small>Hay un plan esperando por vos · © 2026</small>
      </footer>

      <div className="mobile">
        <Link to="/">
          <Compass />
          Explorar
        </Link>
        <Link to="/create">
          <Plus />
          Crear
        </Link>
        <Link to={user ? '/categories' : '/login'}>
          <Ticket />
          Cuenta
        </Link>
      </div>
    </div>
  );
}

// =========================================
// PÁGINA PRINCIPAL
// =========================================

function Home() {
  const [items, setItems] = useState([]);
  const [cats, setCats] = useState([]);
  const [search, setSearch] = useState('');
  const [cat, setCat] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    api('/categories')
      .then(setCats)
      .catch(() => {});
  }, []);

  useEffect(() => {
    const q = new URLSearchParams();

    if (search) q.set('search', search);
    if (cat) q.set('category', cat);

    api('/events?' + q)
      .then(setItems)
      .catch(e => setError(e.message));
  }, [search, cat]);

  return (
    <>
      {/* HERO */}
      <motion.section
        className="hero"
        initial="hidden"
        animate="visible"
        variants={stagger}
      >
        <div>
          <motion.label variants={reveal}>
            DESCUBRÍ EVENTOS
          </motion.label>

          <motion.h1 variants={reveal}>
            Hay un plan<br />
            esperando<br />
            por <em>vos.</em>
          </motion.h1>

          <motion.p variants={reveal}>
            Descubrí experiencias, conectá con personas
            y encontrá tu próximo evento.
          </motion.p>

          <motion.div className="heroBtns" variants={reveal}>
            <motion.a
              className="btn"
              href="#events"
              whileHover={{ scale: 1.06 }}
              whileTap={{ scale: 0.96 }}
            >
              Explorar eventos <span>→</span>
            </motion.a>

            <motion.div
              whileHover={{ scale: 1.06 }}
              whileTap={{ scale: 0.96 }}
            >
              <Link className="ghost" to="/create">
                Crear evento
              </Link>
            </motion.div>
          </motion.div>
        </div>

        <motion.div
          className="orb"
          aria-hidden="true"
          initial={{ opacity: 0, scale: 0.7, rotate: -15 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 1.2, ease: 'easeOut' }}
        />
      </motion.section>

      {/* HISTORIA DE NÜVIA / VIDEO */}
      <motion.section
        className="story"
        id="story"
        initial={{ opacity: 0, y: 55 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.8 }}
      >
        <motion.div
          className="storyContent"
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <motion.label variants={reveal}>
            UN LUGAR PARA VIVIR MÁS
          </motion.label>

          <motion.h2 variants={reveal}>
            No se trata solamente de salir.
            <br />
            Se trata de <em>vivir algo.</em>
          </motion.h2>

          <motion.p variants={reveal}>
            NÜVIA nació para conectar personas con experiencias.
            Descubrí eventos, encontrá gente con tus mismos intereses
            y transformá un día cualquiera en algo memorable.
          </motion.p>

          <motion.span className="storyTag" variants={reveal}>
            DESCUBRÍ · CONECTÁ · VIVÍ
          </motion.span>
        </motion.div>

        <motion.div
          className="storyVideo"
          initial={{ opacity: 0, scale: 0.94 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9 }}
        >
          <video
            src="/videos/nuvia_final_v2.mp4"
            autoPlay
            muted
            playsInline
            loop
            preload="metadata"
            controls
          />
        </motion.div>
      </motion.section>

      {/* BENEFICIOS */}
      <motion.section
        className="features"
        id="about"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        variants={stagger}
      >
        <motion.div
          className="feature"
          variants={reveal}
          whileHover={{ y: -8, scale: 1.03 }}
          transition={{ duration: 0.3 }}
        >
          <div className="featureIcon">
            <CalendarDays />
          </div>
          <div>
            <h3>Descubrí</h3>
            <p>Nuevos planes y actividades.</p>
          </div>
        </motion.div>

        <motion.div
          className="feature"
          variants={reveal}
          whileHover={{ y: -8, scale: 1.03 }}
          transition={{ duration: 0.3 }}
        >
          <div className="featureIcon">
            <Users />
          </div>
          <div>
            <h3>Conectá</h3>
            <p>Con personas que comparten tus intereses.</p>
          </div>
        </motion.div>

        <motion.div
          className="feature"
          variants={reveal}
          whileHover={{ y: -8, scale: 1.03 }}
          transition={{ duration: 0.3 }}
        >
          <div className="featureIcon">
            <Star />
          </div>
          <div>
            <h3>Viví</h3>
            <p>Experiencias únicas en tu ciudad.</p>
          </div>
        </motion.div>
      </motion.section>

      {/* EVENTOS */}
      <motion.section
        className="section"
        id="events"
        initial={{ opacity: 0, y: 35 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.1 }}
        transition={{ duration: 0.7 }}
      >
        <label>LA AGENDA TE ESPERA</label>

        <h2>
          Encontrá tu próximo plan<span>.</span>
        </h2>

        <p>Una selección de eventos para salir de la rutina.</p>

        <div className="filters">
          <div>
            <Search />
            <input
              placeholder="Buscá por evento, lugar o palabra clave..."
              value={search}
              onChange={e => setSearch(e.target.value)}
            />
          </div>

          <select
            value={cat}
            onChange={e => setCat(e.target.value)}
          >
            <option value="">Todas las categorías</option>
            {cats.map(c => (
              <option key={c._id} value={c._id}>
                {c.name}
              </option>
            ))}
          </select>
        </div>

        {error && (
          <p className="error">
            {error} — ¿Está iniciado el backend?
          </p>
        )}

        <div className="grid">
          {items.map(e => (
            <MotionLink
              className="card"
              to={'/events/' + e._id}
              key={e._id}
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              whileHover={{ y: -8, scale: 1.02 }}
              transition={{ duration: 0.3 }}
            >
              <div
                className="art"
                style={{
                  background: `linear-gradient(130deg,${e.category?.color || '#a8e34f'}77,#172219)`
                }}
              >
                <small>{e.category?.name}</small>
                <strong>✳</strong>
                <b>
                  {new Date(e.startsAt).toLocaleDateString('es-AR', {
                    day: '2-digit',
                    month: 'short'
                  })}
                </b>
              </div>

              <div className="cardBody">
                <small>
                  ◷ {new Date(e.startsAt).toLocaleString('es-AR', {
                    dateStyle: 'medium',
                    timeStyle: 'short'
                  })}
                  　⌖ {e.location}
                </small>

                <h3>{e.title}</h3>
                <p>{e.description}</p>

                <div>
                  Por {e.createdBy?.name}
                  <ArrowUpRight size={17} />
                </div>
              </div>
            </MotionLink>
          ))}
        </div>

        {!items.length && !error && (
          <div className="empty">
            <h3>Todavía no hay eventos</h3>
            <p>
              Creá el primero y empezá a compartir experiencias.
            </p>
            <Link className="btn" to="/create">
              Crear evento
            </Link>
          </div>
        )}
      </motion.section>

      {/* LLAMADO A LA ACCIÓN */}
      <motion.section
        className="cta"
        initial={{ opacity: 0, y: 35 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
      >
        <div>
          <label>TU IDEA PUEDE SER EL PRÓXIMO PLAN</label>
          <h2>¿Tenés algo para compartir?</h2>
          <p>
            Creá un evento y reuní a personas que quieran vivirlo con vos.
          </p>
        </div>

        <motion.div
          whileHover={{ scale: 1.06 }}
          whileTap={{ scale: 0.96 }}
        >
          <Link className="lightBtn" to="/create">
            Crear mi evento ↗
          </Link>
        </motion.div>
      </motion.section>
    </>
  );
}

// =========================================
// LOGIN Y REGISTRO
// =========================================

function AuthPage({ register = false }) {
  const { login } = useAuth();
  const nav = useNavigate();

  const [v, setV] = useState({
    name: '',
    email: '',
    password: ''
  });

  const [err, setErr] = useState('');
  const [msg, setMsg] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  async function submit(e) {
    e.preventDefault();
    setErr('');

    try {
      if (register) {
        const d = await api('/auth/register', json('POST', v));
        setMsg(d.message);
      } else {
        await login(v);
        nav('/');
      }
    } catch (e) {
      setErr(e.message);
    }
  }

  return (
    <motion.div
      className="auth"
      initial={{ opacity: 0, y: 25 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
    >
      <aside>
        <b className="brand">
          nüvia<span>.</span>
        </b>

        <h1>
          Las mejores historias empiezan con un <em>sí.</em>
        </h1>

        <p>
          Encontrá tu gente. Compartí lo que te apasiona. Viví más.
        </p>
      </aside>

      <div className="authForm">
        <Link to="/">← Volver al inicio</Link>

        <label>
          {register ? 'SUMATE A NÜVIA' : 'QUÉ BUENO VERTE'}
        </label>

        <h2>
          {register ? 'Creá tu cuenta' : 'Bienvenido de nuevo'}
          <span>.</span>
        </h2>

        <p>
          {register
            ? 'Un mundo de experiencias te está esperando.'
            : 'Ingresá para seguir descubriendo experiencias.'}
        </p>

        {err && <p className="error">{err}</p>}
        {msg && <p className="success">{msg}</p>}

        <form onSubmit={submit}>
          {register && (
            <label>
              Nombre
              <input
                required
                minLength="2"
                value={v.name}
                onChange={e =>
                  setV({ ...v, name: e.target.value })
                }
              />
            </label>
          )}

          <label>
            Correo electrónico
            <input
              type="email"
              required
              value={v.email}
              onChange={e =>
                setV({ ...v, email: e.target.value })
              }
            />
          </label>

          <label>
            Contraseña
            <div className="passwordField" style={{ position: 'relative' }}>
              <input
                type={showPassword ? 'text' : 'password'}
                required
                minLength="8"
                value={v.password}
                onChange={e =>
                  setV({ ...v, password: e.target.value })
                }
                style={{ width: '100%', paddingRight: '3.2rem' }}
              />
              <button
                type="button"
                className="passwordToggle"
                onClick={() => setShowPassword(visible => !visible)}
                aria-label={showPassword ? 'Ocultar contraseña' : 'Mostrar contraseña'}
                aria-pressed={showPassword}
                title={showPassword ? 'Ocultar contraseña' : 'Mostrar contraseña'}
                style={{
                  position: 'absolute',
                  top: '50%',
                  right: '0.8rem',
                  transform: 'translateY(-50%)',
                  display: 'grid',
                  placeItems: 'center',
                  padding: '0.35rem',
                  border: 0,
                  background: 'transparent',
                  color: "#000000",
                  cursor: 'pointer' 
                }}
              >
                {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
              </button>
            </div>
          </label>

          <motion.button
            className="btn"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
          >
            {register ? 'Crear mi cuenta' : 'Ingresar'}
          </motion.button>
        </form>

        <small>
          {register
            ? '¿Ya tenés cuenta?'
            : '¿Todavía no tenés cuenta?'}{' '}

          <Link to={register ? '/login' : '/register'}>
            {register ? 'Ingresá' : 'Registrate'}
          </Link>
        </small>
      </div>
    </motion.div>
  );
}

// =========================================
// VERIFICACIÓN DE CORREO
// =========================================

function Verify() {
  const [p] = useSearchParams();
  const [msg, setMsg] = useState('Verificando correo...');

  useEffect(() => {
    const t = p.get('token');

    if (t) {
      api('/auth/verify-email', json('POST', { token: t }))
        .then(d => setMsg(d.message))
        .catch(e => setMsg(e.message));
    } else {
      setMsg('Falta el token de verificación');
    }
  }, []);

  return (
    <motion.div
      className="empty"
      initial={{ opacity: 0, y: 25 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
    >
      <MailCheck size={40} />
      <h2>Verificación de cuenta</h2>
      <p>{msg}</p>
      <Link className="btn" to="/login">
        Ir a ingresar
      </Link>
    </motion.div>
  );
}

// =========================================
// FORMULARIO DE EVENTOS
// =========================================

function EventForm({ initial = {}, onSave }) {
  const [cats, setCats] = useState([]);

  const [v, setV] = useState({
    title: initial.title || '',
    description: initial.description || '',
    location: initial.location || '',
    startsAt: initial.startsAt
      ? new Date(initial.startsAt).toISOString().slice(0, 16)
      : '',
    category: initial.category?._id || initial.category || ''
  });

  useEffect(() => {
    api('/categories').then(setCats);
  }, []);

  function change(e) {
    setV({
      ...v,
      [e.target.name]: e.target.value
    });
  }

  return (
    <form
      className="form"
      onSubmit={e => {
        e.preventDefault();
        onSave({
          ...v,
          startsAt: new Date(v.startsAt).toISOString()
        });
      }}
    >
      <label>
        Nombre
        <input
          name="title"
          required
          minLength="3"
          value={v.title}
          onChange={change}
        />
      </label>

      <label>
        Descripción
        <textarea
          name="description"
          required
          minLength="10"
          value={v.description}
          onChange={change}
        />
      </label>

      <label>
        Fecha y hora
        <input
          type="datetime-local"
          name="startsAt"
          required
          value={v.startsAt}
          onChange={change}
        />
      </label>

      <label>
        Ubicación
        <input
          name="location"
          required
          value={v.location}
          onChange={change}
        />
      </label>

      <label>
        Categoría
        <select
          name="category"
          required
          value={v.category}
          onChange={change}
        >
          <option value="">Elegí categoría</option>
          {cats.map(c => (
            <option value={c._id} key={c._id}>
              {c.name}
            </option>
          ))}
        </select>
      </label>

      <motion.button
        className="btn"
        whileHover={{ scale: 1.03 }}
        whileTap={{ scale: 0.97 }}
      >
        Guardar evento
      </motion.button>
    </form>
  );
}

// =========================================
// CREAR EVENTO
// =========================================

function Create() {
  const nav = useNavigate();
  const [err, setErr] = useState('');

  return (
    <motion.div
      className="page"
      initial={{ opacity: 0, y: 25 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
    >
      <Link to="/">← Volver</Link>
      <label>COMPARTÍ TU IDEA</label>
      <h1>
        Crear un evento<span>.</span>
      </h1>

      {err && <p className="error">{err}</p>}

      <EventForm
        onSave={v =>
          api('/events', json('POST', v))
            .then(() => nav('/'))
            .catch(e => setErr(e.message))
        }
      />
    </motion.div>
  );
}

// =========================================
// EDITAR EVENTO
// =========================================

function Edit() {
  const { id } = useParams();
  const nav = useNavigate();

  const [item, setItem] = useState(null);
  const [err, setErr] = useState('');

  useEffect(() => {
    api('/events/' + id)
      .then(setItem)
      .catch(e => setErr(e.message));
  }, [id]);

  return (
    <motion.div
      className="page"
      initial={{ opacity: 0, y: 25 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
    >
      <Link to={'/events/' + id}>← Volver</Link>
      <label>ACTUALIZÁ TU EVENTO</label>
      <h1>
        Editar evento<span>.</span>
      </h1>

      {err && <p className="error">{err}</p>}

      {item && (
        <EventForm
          initial={item}
          onSave={v =>
            api('/events/' + id, json('PUT', v))
              .then(() => nav('/events/' + id))
              .catch(e => setErr(e.message))
          }
        />
      )}
    </motion.div>
  );
}

// =========================================
// DETALLE DE EVENTO
// =========================================

function Detail() {
  const { id } = useParams();
  const { user } = useAuth();
  const nav = useNavigate();

  const [e, setE] = useState(null);
  const [err, setErr] = useState('');

  useEffect(() => {
    api('/events/' + id)
      .then(setE)
      .catch(x => setErr(x.message));
  }, [id]);

  async function del() {
    if (confirm('¿Eliminar evento?')) {
      try {
        await api('/events/' + id, { method: 'DELETE' });
        nav('/');
      } catch (x) {
        setErr(x.message);
      }
    }
  }

  if (!e) {
    return <div className="page">{err || 'Cargando...'}</div>;
  }

  return (
    <motion.div
      className="page"
      initial={{ opacity: 0, y: 25 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
    >
      <Link to="/">← Explorar</Link>

      <div className="detailArt">✳</div>

      <label>{e.category?.name}</label>
      <h1>{e.title}</h1>
      <p>{e.description}</p>

      <p>
        ◷ {new Date(e.startsAt).toLocaleString('es-AR')}
        　⌖ {e.location}
      </p>

      <small>Organizado por {e.createdBy?.name}</small>

      {user?.id === e.createdBy?._id && (
        <div className="heroBtns">
          <Link className="ghost" to={'/events/' + id + '/edit'}>
            Editar
          </Link>

          <button className="danger" onClick={del}>
            Eliminar
          </button>
        </div>
      )}
    </motion.div>
  );
}

// =========================================
// CATEGORÍAS
// =========================================


function Categories() {
  const { user } = useAuth();
  const isAdmin = user?.role === 'admin';
  const [items, setItems] = useState([]);
  const [eventItems, setEventItems] = useState([]);
  const [search, setSearch] = useState('');
  const [editingId, setEditingId] = useState(null);

  const [form, setForm] = useState({
    name: '',
    description: '',
    color: '#A8E34F'
  });

  const [err, setErr] = useState('');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  async function load() {
    setLoading(true);

    try {
      const [categories, events] = await Promise.all([
        api('/categories'),
        api('/events')
      ]);

      setItems(categories);
      setEventItems(events);
      setErr('');
    } catch (e) {
      setErr(e.message || 'No se pudieron cargar los datos.');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
  }, []);

  function resetForm() {
    setEditingId(null);
    setForm({
      name: '',
      description: '',
      color: '#A8E34F'
    });
  }

  function startEdit(category) {
    setEditingId(category._id);

    setForm({
      name: category.name || '',
      description: category.description || '',
      color: category.color || '#A8E34F'
    });

    setErr('');

    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  }

  async function saveCategory(e) {
    e.preventDefault();

    const cleanName = form.name.trim();
    const cleanDescription = form.description.trim();

    if (cleanName.length < 2) {
      setErr('El nombre debe tener al menos 2 caracteres.');
      return;
    }

    setSaving(true);
    setErr('');

    try {
      const data = {
        name: cleanName,
        description: cleanDescription,
        color: form.color
      };

      if (editingId) {
        await api(
          '/categories/' + editingId,
          json('PUT', data)
        );
      } else {
        await api('/categories', json('POST', data));
      }

      resetForm();
      await load();
    } catch (e) {
      setErr(e.message || 'No se pudo guardar la categoría.');
    } finally {
      setSaving(false);
    }
  }

  async function remove(category) {
    const confirmed = window.confirm(
      `¿Seguro que querés eliminar "${category.name}"?`
    );

    if (!confirmed) return;

    setErr('');

    try {
      await api('/categories/' + category._id, {
        method: 'DELETE'
      });

      if (editingId === category._id) {
        resetForm();
      }

      await load();
    } catch (e) {
      setErr(e.message || 'No se pudo eliminar la categoría.');
    }
  }

  function countEvents(categoryId) {
    return eventItems.filter(event => {
      const id = event.category?._id || event.category;
      return String(id) === String(categoryId);
    }).length;
  }

  const filteredItems = items.filter(category =>
    category.name.toLowerCase().includes(search.toLowerCase()) ||
    (category.description || '').toLowerCase().includes(search.toLowerCase())
  );

  const totalEvents = eventItems.length;

  return (
    <motion.div
      className="page"
      initial={{ opacity: 0, y: 25 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
    >
      <label>ORGANIZACIÓN</label>

      <h1>
        Administración de categorías<span>.</span>
      </h1>

      <p>
        Organizá las experiencias de NÜVIA y personalizá
        cada categoría.
      </p>

      {err && (
        <p className="error" role="alert">
          {err}
        </p>
      )}

      {/* ESTADÍSTICAS */}

      <div className="grid" style={{ marginBottom: '2rem' }}>
        <div className="card" style={{ padding: '1.5rem' }}>
          <small>CATEGORÍAS CREADAS</small>
          <h2>{items.length}</h2>
        </div>

        <div className="card" style={{ padding: '1.5rem' }}>
          <small>EVENTOS REGISTRADOS</small>
          <h2>{totalEvents}</h2>
        </div>
      </div>

      {/* FORMULARIO */}
      {isAdmin ? (
      <div
        className="card"
        style={{
          padding: '1.5rem',
          marginBottom: '2rem'
        }}
      >
        <label>
          {editingId ? 'EDITAR CATEGORÍA' : 'NUEVA CATEGORÍA'}
        </label>

        <h2>
          {editingId ? 'Personalizá tu categoría' : 'Crear categoría'}
        </h2>

        <form className="form" onSubmit={saveCategory}>
          <label>
            Nombre

            <input
              value={form.name}
              onChange={e =>
                setForm({ ...form, name: e.target.value })
              }
              placeholder="Ej: Música"
              required
              minLength="2"
              maxLength="50"
            />
          </label>

          <label>
            Descripción

            <textarea
              value={form.description}
              onChange={e =>
                setForm({ ...form, description: e.target.value })
              }
              placeholder="Contá qué tipo de eventos pertenecen a esta categoría..."
              maxLength="180"
              rows="3"
            />

            <small>
              {form.description.length}/180 caracteres
            </small>
          </label>

          <label>
            Color de categoría

            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '1rem',
                flexWrap: 'wrap'
              }}
            >
              <input
                type="color"
                value={form.color}
                onChange={e =>
                  setForm({ ...form, color: e.target.value })
                }
                aria-label="Elegir color"
                style={{
                  width: '65px',
                  height: '48px',
                  padding: '3px',
                  cursor: 'pointer'
                }}
              />

              <strong>{form.color.toUpperCase()}</strong>

              <span
                style={{
                  width: '18px',
                  height: '18px',
                  borderRadius: '50%',
                  background: form.color
                }}
              />
            </div>
          </label>

          {/* VISTA PREVIA */}

          <div
            style={{
              padding: '1.2rem',
              borderRadius: '14px',
              background: `linear-gradient(130deg, ${form.color}55, #172219)`,
              border: `1px solid ${form.color}`
            }}
          >
            <small style={{ color: '#fff' }}>
              VISTA PREVIA
            </small>

            <h3 style={{ color: '#fff', margin: '0.5rem 0' }}>
              {form.name || 'Nombre de categoría'}
            </h3>

            <p style={{ color: '#eee', margin: 0 }}>
              {form.description || 'Descripción de la categoría'}
            </p>
          </div>

          <div className="categoryActions">
            <button
              className="btn"
              type="submit"
              disabled={saving}
            >
              {saving
                ? 'Guardando...'
                : editingId
                  ? 'Guardar cambios'
                  : 'Crear categoría'}
            </button>

            {editingId && (
              <button
                className="ghost"
                type="button"
                onClick={resetForm}
              >
                Cancelar edición
              </button>
            )}
          </div>
        </form>
      </div>
      ) : (
        <p className="card" style={{ padding: '1rem' }}>
          Solo un administrador puede crear, editar o eliminar categorías.
        </p>
      )}

      {/* LISTADO */}

      <label>TUS CATEGORÍAS</label>

      <h2>Gestioná tus categorías</h2>

      <div className="filters">
        <div>
          <Search />
          <input
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Buscar categoría..."
          />
        </div>
      </div>

      {loading ? (
        <p>Cargando categorías...</p>
      ) : filteredItems.length === 0 ? (
        <div className="empty">
          <h3>No encontramos categorías</h3>
          <p>Probá con otra búsqueda o creá una nueva.</p>
        </div>
      ) : (
        <div className="grid">
          {filteredItems.map(category => {
            const count = countEvents(category._id);

            
return (
  <motion.div
    className="card categoryCard"
    key={category._id}
    layout
    initial={{ opacity: 0, y: 15 }}
    animate={{ opacity: 1, y: 0 }}
    whileHover={{
      y: -6,
      borderColor: category.color || '#A8E34F',
      boxShadow: `0 10px 30px ${category.color || '#A8E34F'}35`
    }}
    style={{
      overflow: 'hidden',
      borderTop: `4px solid ${category.color || '#A8E34F'}`,
      position: 'relative',
      transition: 'border-color 0.25s, box-shadow 0.25s'
    }}
  >
    {isAdmin && <button
      type="button"
      onClick={() => remove(category)}
      title="Eliminar categoría"
      aria-label={`Eliminar categoría ${category.name}`}
      style={{
        position: 'absolute',
        top: '12px',
        right: '12px',
        background: 'transparent',
        border: 'none',
        color: category.color || '#A8E34F',
        cursor: 'pointer',
        padding: '6px',
        display: 'grid',
        placeItems: 'center'
      }}
    >
      <Trash2 size={19} />
    </button>}

    <div style={{ padding: '1.3rem' }}>
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '0.7rem',
          paddingRight: '2rem'
        }}
      >
        <span
          style={{
            width: '13px',
            height: '13px',
            borderRadius: '50%',
            background: category.color || '#A8E34F',
            flexShrink: 0
          }}
        />

        <h3 style={{ margin: 0 }}>
          {category.name}
        </h3>
      </div>

      <p style={{ minHeight: '45px' }}>
        {category.description || 'Sin descripción.'}
      </p>

      <small>
        {count} {count === 1 ? 'evento asociado' : 'eventos asociados'}
      </small>

      {isAdmin && <div className="categoryActions" style={{ marginTop: '1rem' }}>
        <button
          className="ghost"
          type="button"
          onClick={() => startEdit(category)}
        >
          Editar
        </button>
      </div>}
    </div>
  </motion.div>
);
          })}
        </div>
      )}
    </motion.div>
  );
}

// =========================================
// INICIO DE LA APLICACIÓN
// =========================================

function App() {
  return (
    <BrowserRouter>
      <Provider>
        <Layout />
      </Provider>
    </BrowserRouter>
  );
}

createRoot(document.getElementById('root')).render(<App />);
