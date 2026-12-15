import { createRoot } from 'react-dom/client';
import { StrictMode } from 'react';

import App from './App';
import config from './config';
import { API, Server } from './API';
import './style.css';

class RootElementNotFound extends Error {
  constructor() {
    super('No se encontró el elemento raíz de la aplicación.');
  }
}

const server = new Server(config.serverURL);
const api = new API(server);
const root = document.getElementById('root');

if (!root) throw new RootElementNotFound();

createRoot(root).render(
  <StrictMode>
    <App api={api}/>
  </StrictMode>
);
