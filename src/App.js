// src/App.js
import React from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import NavBar from './components/NavBar.js';
import Login from './components/Login.js';
import Register from './components/Register.js';
import BookForm from './components/BookForm.js';
import BookList from './components/BookList.js';
import BookMatch from './components/BookMatch.js';
import ExchangeRequests from './components/ExchangeRequests.js';
import ManageRequests from './components/ManageRequests.js';
import Home from './components/Home.js'; // Import the Home component
import './App.css';

function App() {
  return (
    <Router>
      <div className="app-container">
        <NavBar />
        <div className="content-container">
          <Routes>
            <Route path="/" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/mybooks" element={<BookList />} />
            <Route path="/addbook" element={<BookForm />} />
            <Route path="/matches" element={<BookMatch />} />
            <Route path="/exchange-request" element={<ExchangeRequests />} />
            <Route path="/manage-requests" element={<ManageRequests />} />
            <Route path="/home" element={<Home />} /> {/* Add the Home route */}
          </Routes>
        </div>
      </div>
    </Router>
  );
}

export default App;
