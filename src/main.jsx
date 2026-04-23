import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

const rootElement = document.getElementById('root');
if (rootElement) {
  createRoot(rootElement).render(
    <StrictMode>
      <App />
    </StrictMode>,
  )
}

class ReactMfeElement extends HTMLElement {
  _service = null;
  _root = null;

  set preferenceService(value) {
    this._service = value;
    this.render();
  }

  connectedCallback() {
    this._root = createRoot(this);
    this.render();
  }

  render() {
    if (this._root) {
      this._root.render(
        <StrictMode>
          <App preferenceService={this._service} />
        </StrictMode>
      );
    }
  }
}

if (!customElements.get('react-mfe-remote-tag')) {
  customElements.define('react-mfe-remote-tag', ReactMfeElement);
}
