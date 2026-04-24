<<<<<<< HEAD
import LoginPage from './LoginPage'

function App() {
  return <LoginPage />
}

export default App
=======
import React from 'react';
import './App.css';
import Counter from './Counter';
import useFetch from './useFetch';

function App() {
  const { data, loading } = useFetch('https://jsonplaceholder.typicode.com/todos/1');

  return (
    <div className="App">
      <h1>State Management Demo</h1>
      <Counter />
      {loading ? <p>Loading...</p> : <p>Title: {data.title}</p>}
    </div>
  );
}

export default App;
>>>>>>> 607415528968ebbfad9b1d5bccdf620b5f75abaa
