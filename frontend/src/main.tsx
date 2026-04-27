import { createRoot } from 'react-dom/client';
import { useEffect, useState } from 'react';

function App() {
  const [name, setName] = useState('');

  useEffect(() => {
    fetch('http://localhost:3000/test')
      .then(r => r.json())
      .then(d => setName(d.name));
  }, []);

  return <div>{name}</div>;
}

createRoot(document.getElementById('root')!).render(<App />);
