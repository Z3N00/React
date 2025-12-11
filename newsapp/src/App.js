
import './App.css';

import React, { Component } from 'react'
import Navbar from './components/Navbar';
import News from './components/News';
import About from './components/About';

import {
  BrowserRouter as Router,
  Routes,
  Route,
} from "react-router-dom";


export default class App extends Component {

  constructor(props) {
    super(props);
    const savedLang = localStorage.getItem("language") || "en";
    this.state = { language: savedLang  };
  }

  changeLanguage = (lang) => {
    localStorage.setItem("language", lang);
    this.setState({ language: lang });
  }

  render() {
    return (
      <div>
        <Router>
          <Navbar language={this.state.language} onLanguageChange={this.changeLanguage}/>
          <Routes>
            <Route exact path="/" element={<News key="everything" category="everything" language={this.state.language}/>}></Route>
            <Route exact path="/home" element={<News key="world" category="world" language={this.state.language}/>}></Route>
            <Route exact path="/business" element={<News key="business" category="business" language={this.state.language}/>}></Route>
            <Route exact path="/entertainment" element={<News key ="entertainement" category="entertainement" language={this.state.language}/>}></Route>
            <Route exact path="/general" element={<News key="general" category="general" language={this.state.language}/>}></Route>
            <Route exact path="/health" element={<News key="health" category="health" language={this.state.language}/>}></Route>
            <Route exact path="/science" element={<News key="science" category="science" language={this.state.language}/>}></Route>
            <Route exact path="/sports" element={<News key="sports" category="sports" language={this.state.language}/>}></Route>
            <Route exact path="/technology" element={<News key="technology" category="technology" language={this.state.language}/>}></Route>
            <Route exact path="/about" element={<About/>}></Route>
          </Routes>
          
        </Router>
      </div>
    );
  }
}

