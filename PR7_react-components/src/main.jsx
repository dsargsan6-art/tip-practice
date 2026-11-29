import { createRoot } from 'react-dom/client';
import App from './App.jsx';
import './styles.css';

// StrictMode намеренно не используется, чтобы лог в консоли не дублировался
createRoot(document.getElementById('root')).render(<App />);
