import React, { Component } from "react";
import NewsItems from "./NewsItems";
// import clickSound from "./mixkit-quick-win-video-game-notification-269.wav";
import Spinner from "./Spinner";
import PropTypes from "prop-types";
import InfiniteScroll from "react-infinite-scroll-component";


export default class News extends Component {
  static defaultProps = {
    pageSize: 9,
    category: "general",
  };

  static propTypes = {
    pageSize: PropTypes.number,
    category: PropTypes.string,
  };

  Capitalize = (str) => {
    return str.charAt(0).toUpperCase() + str.slice(1);
  };

  constructor(props) {
    super(props);
    this.state = {
      articles: [],
      loading: false,
      page: 1,
      pageSize: 9,
      totalResults: 0,
    };

    document.title = `${this.Capitalize(this.props.category)}-FastNews`;
  }

  async componentDidMount() {
    this.updateNews();
  }

  updateNews = async () => {
    const { page, pageSize } = this.state;
    this.props.setProgress(10);
    

    let url = `https://newsapi.org/v2/top-headlines?country=us&category=${this.props.category}&apiKey=${this.props.apiKey}&page=${page}&pageSize=${pageSize}`;
   // let url = 'https://newsapi.org/v2/top-headlines?country=us&category=business&apiKey=7453893d50c44c598a5fa8db591ce8bb'

    this.setState({ loading: false });

    let data = await fetch(url);
    let parsedData = await data.json();
    this.props.setProgress(70);

    this.setState({
      articles: parsedData.articles || [],
      totalResults: parsedData.totalResults,
      loading: false,
    });
    this.props.setProgress(100);
  };

  // handlePrevClick = async () => {
  //   this.setState(
  //     (prevState) => ({ page: prevState.page - 1 }),
  //     this.updateNews,
  //   );

  //   const myAudio = document.getElementById("my-audio");
  //   if (myAudio) {
  //     myAudio.currentTime = 0;
  //     myAudio.play();
  //   }
  // };

  // handleNextClick = async () => {
  //   if (this.state.page + 1 > Math.ceil(this.state.totalResults / this.props.pageSize)) {
  //   } else {
  //     this.setState(
  //       (prevState) => ({ page: prevState.page + 1 }),
  //       this.updateNews,
  //     );
  //   }

  //   const myAudio = document.getElementById("my-audio");
  //   if (myAudio) {
  //     myAudio.play();
  //   }
  // };

    fetchMoreData = async() => {
      const { page, pageSize } = this.state;
    this.setState({ page: this.state.page + 1 });

    let url = `https://newsapi.org/v2/top-headlines?country=us&category=${this.props.category}&apiKey=${this.props.apiKey}&page=${page}&pageSize=${pageSize}`;
   // let url = 'https://newsapi.org/v2/top-headlines?country=us&category=business&apiKey=7453893d50c44c598a5fa8db591ce8bb'

   

    let data = await fetch(url);
    let parsedData = await data.json();

    this.setState({
      articles: this.state.articles.concat(parsedData.articles),
      totalResults: parsedData.totalResults,
      loading: false,
    });
  };

  render() {
    return (
      <>
        
          <h1 className="text-center my-3" style={{ padding: "20px 0px" }}>
            Fast News - Top {this.Capitalize(this.props.category)} Headlines
          </h1>

          {this.state.loading && <Spinner />}

          <InfiniteScroll
            dataLength={this.state.articles.length}
            next={this.fetchMoreData}
            hasMore={this.state.articles.length !== this.state.totalResults}
            loader={<Spinner/>}
          >

            <div className="container">
            <div className="row">
              {this.state.articles.map((element) => (
                <div className="col-md-4" key={element.url}>
                  <NewsItems
                    title={element.title ? element.title.slice(0, 45) : ""}
                    description={
                      element.description
                        ? element.description.slice(0, 88)
                        : ""
                    }
                    imageUrl={element.urlToImage}
                    newsUrl={element.url}
                    author={element.author}
                    date={element.publishedAt}
                    source={element.source.name}
                  />
                </div>
                ))}
            </div>
             </div>
          </InfiniteScroll>
       










{/* 

        <div className="container my-3">
          <h1 className="text-center my-3"style={{padding: "20px 0px"}}>Fast News - Top {this.Capitalize(this.props.category)} Headlines</h1>
        
          {this.state.loading && <Spinner />}

          <div className="row">
            {!this.state.loading &&  this.state.articles.map((element) => (
              <div className="col-md-4" key={element.url}>
                <NewsItems
                  title={element.title ? element.title.slice(0, 45) : ""}
                  description={
                    element.description ? element.description.slice(0, 88) : ""
                  }
                  imageUrl={element.urlToImage}
                  newsUrl={element.url}
                  author={element.author}
                  date={element.publishedAt}
                  source={element.source.name}
                />
              </div>
            ))}
          </div>

          <div className="container d-flex justify-content-between my-3">
            <button
              disabled={this.state.page <= 1}
              className="btn btn-primary btn-sm"
              onClick={this.handlePrevClick}
            >
              &larr; Previous
            </button>

            <audio id="my-audio" src={clickSound} ></audio>


            <button
              disabled={
                this.state.page + 1 > Math.ceil(this.state.totalResults / this.props.pageSize)
              }
              className="btn btn-primary btn-sm"
              onClick={this.handleNextClick}
            >
              Next &rarr;
            </button>
          </div>
        </div> */}



      </>
    );
  }
}
