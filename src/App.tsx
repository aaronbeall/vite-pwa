import './App.css'

function App() {
  return (
    <div className="container">
      <header>
        <img src="/pwa-192x192.png" className="logo" alt="App logo" style={{ height: 80 }} />
        <h1>Vite + React PWA Demo <span role="img" aria-label="rocket">🚀</span></h1>
      </header>
      <main>
        <section className="description">
          <h2>About This Project <span role="img" aria-label="information">ℹ️</span></h2>
          <p>
            This project is a minimal test of Progressive Web App (PWA) functionality using <a href="https://vite-pwa-org.netlify.app/" target="_blank" rel="noopener noreferrer">VitePWA</a>.<br />
            <strong>Features:</strong>
          </p>
          <ul>
            <li><span role="img" aria-label="install">📲</span> Installable app (look for the install button in your browser)</li>
            <li><span role="img" aria-label="offline">📡</span> Offline support (works after first load in production build)</li>
            <li><span role="img" aria-label="gear">⚙️</span> Manifest and icons configured for PWA compliance</li>
          </ul>
          <p>
            <strong>How to test: <span role="img" aria-label="test">🧪</span></strong>
          </p>
          <ol>
            <li>Build and preview the app: <code>npm run build &amp;&amp; npm run preview</code></li>
            <li>Open the preview URL in your browser <span role="img" aria-label="browser">🌐</span></li>
            <li>Install the app using your browser's install button <span role="img" aria-label="install">📲</span></li>
            <li>Switch your browser to offline mode and reload &mdash; the app should still load <span role="img" aria-label="offline">📡</span></li>
          </ol>
          <p style={{ fontSize: '0.95em', color: '#888' }}>
            (Note: Offline support does not work in Vite dev mode, only in production preview. You must use an actual server, such as <code>vite preview</code>, to test offline mode.)
          </p>
        </section>
        <section className="todo-container">
          <h2>TODO <span role="img" aria-label="clipboard">📋</span></h2>
          <ul style={{ listStyle: 'none', paddingLeft: 0 }}>
            <li><input type="checkbox" checked disabled /><span>Install button</span></li>
            <li><input type="checkbox" checked disabled /><span>Offline support</span></li>
            <li><input type="checkbox" disabled /><span>Routing</span></li>
            <li><input type="checkbox" disabled /><span>Local DB</span></li>
            <li><input type="checkbox" disabled /><span>API Calls</span></li>
            <li><input type="checkbox" disabled /><span>Notifications</span></li>
            <li><input type="checkbox" disabled /><span>Push notifications</span></li>
            <li><input type="checkbox" disabled /><span>Custom Install/Update UIs</span></li>
            <li><input type="checkbox" disabled /><span>Assets generator</span></li>
            <li><input type="checkbox" disabled /><span>Web Share API</span></li>
            <li><input type="checkbox" disabled /><span>Custom URL Handler</span></li>
            <li><input type="checkbox" disabled /><span>Fullscreen and/or Game Mode</span></li>
            <li><input type="checkbox" disabled /><span>Wake Lock API</span></li>
            <li><input type="checkbox" disabled /><span>App Shortcuts</span></li>
          </ul>
        </section>
      </main>
      <footer style={{ marginTop: 32, fontSize: '0.9em', color: '#888' }}>
        <span>Source: <a href="https://github.com/vite-pwa/vite-plugin-pwa" target="_blank" rel="noopener noreferrer">vite-plugin-pwa</a></span>
      </footer>
    </div>
  )
}

export default App
