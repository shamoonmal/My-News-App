import React from "react";
import "./App.css";
import { Component } from "react";
import Navbar from "./components/Navbar";
import News from "./components/News";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import LoadingBar from "react-top-loading-bar";

export default class App extends Component {
  apiKey= process.env.REACT_APP_NEWS_API 
  state = {
    progress: 0,
  };

  setProgress = (progress) => {
    this.setState({ progress: progress });
  };
  render() {
    return (
      <>
        <BrowserRouter>
          <Navbar />

          <LoadingBar
            color="#f11946"
            progress={this.state.progress}
            height={3}
          />

          <Routes>
            <Route
              exact
              path="/Home"
              element={
                <News setProgress={this.setProgress} apiKey={this.apiKey} category="business" />
              }
            />
          </Routes>

          <Routes>
            <Route
              exact
              path="/business"
              element={
                <News setProgress={this.setProgress} apiKey={this.apiKey} category="business" />
              }
            />
          </Routes>

          <Routes>
            <Route
              exact
              path="/"
              element={
                <News setProgress={this.setProgress} apiKey={this.apiKey} category="entertainment" />
              }
            />
          </Routes>

          <Routes>
            <Route
              exact
              path="/general"
              element={
                <News setProgress={this.setProgress} apiKey={this.apiKey} category="general" />
              }
            />
          </Routes>

          <Routes>
            <Route
              exact
              path="/sports"
              element={
                <News setProgress={this.setProgress} apiKey={this.apiKey} category="sports" />
              }
            />
          </Routes>

          <Routes>
            <Route
              exact
              path="/health"
              element={
                <News setProgress={this.setProgress} apiKey={this.apiKey} category="health" />
              }
            />
          </Routes>
          <Routes>
            <Route
              exact
              path="/science"
              element={
                <News setProgress={this.setProgress} apiKey={this.apiKey} category="science" />
              }
            />
          </Routes>
          <Routes>
            <Route
              exact
              path="/technology"
              element={
                <News setProgress={this.setProgress} apiKey={this.apiKey} category="technology" />
              }
            />
          </Routes>
        </BrowserRouter>
      </>
    );
  }
}
