import React from 'react';
function App() {
  return (
    <div style={{ fontFamily: 'Arial', textAlign: 'center', padding: 60 }}>
      <h1>🐳 Dockerized React App</h1>
      <p>This app is served by <strong>nginx</strong> inside a Docker container.</p>
      <p>Build: <code>docker build -t react-app .</code></p>
      <p>Run: <code>docker run -p 3000:80 react-app</code></p>
    </div>
  );
}
export default App;
