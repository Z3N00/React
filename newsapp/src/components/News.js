import React, { Component } from 'react'
import NewsItem from './NewsItem'
import Spinner from './Spinner';
import InfiniteScroll from 'react-infinite-scroll-component';

export class News extends Component {
    constructor() {
      super();
      this.state = {
        articles: [],
        loading: false,
        page: 1
      }
  }

async componentDidMount() {
  await this.fetchNews();
}

async componentDidUpdate(prevProps) {
  if (prevProps.language !== this.props.language) {
    await this.fetchNews();
  }
}
fetchNews = async () => {
  let url = `http://localhost:8000/api/news?page=${this.state.page}&category=${this.props.category}&language=${this.props.language}`;
  this.setState({ loading: true });
  let data = await fetch(url);
  let parsedData = await data.json();

  this.setState({
    articles: parsedData.articles,
    totalResults: parsedData.totalResults,
    loading: false
  });
};


  // handlePreviousClick = async () => {
  //   let url = `http://localhost:8000/api/news?page=${this.state.page - 1}&category=${this.props.category}&language=${this.props.language}`;
  //   let data = await fetch(url);
  //   this.setState({ loading: true });
  //   let parsedData = await data.json();
  //   this.setState({
  //     page: this.state.page - 1,
  //     articles: parsedData.articles,
  //     loading: false
  //   });
  // }
  // handleNextClick = async () => {
  //   let url = `http://localhost:8000/api/news?page=${this.state.page + 1}&category=${this.props.category}&language=${this.props.language}`;
  //   this.setState({ loading: true });
  //   let data = await fetch(url);
  //   let parsedData = await data.json();
  //   this.setState({
  //     page: this.state.page + 1,
  //     articles: parsedData.articles,
  //     loading: false,
  //     totalResults: 0
  //   });
  // }

  fetchMoreData = async () => {
    this.setState({ page: this.state.page + 1 });
    let url = `http://localhost:8000/api/news?page=${this.state.page}&category=${this.props.category}&language=${this.props.language}`;
    let data = await fetch(url);
    let parsedData = await data.json();
    this.setState({
      articles: this.state.articles.concat(parsedData.articles),
      totalResults: parsedData.totalResults,
      page: this.state.page + 1
    });
  }

  render() {
    // let pageSize = 20;
    // let totalPages = Math.ceil(this.state.totalResults / pageSize);
    return (
      <>
        <h1 className='text-center'>NewsMonkey - {this.props.category.charAt(0).toUpperCase() + this.props.category.slice(1)} Headlines</h1>

            <InfiniteScroll
              dataLength={this.state.articles.length}
              next={this.fetchMoreData}
              hasMore={this.state.articles.length !== this.state.totalResults}
              loader={<Spinner/>}
              scrollableTarget="scrollableDiv">
              <div className="container">
              <div className="row">
              {this.state.articles.filter((element) => element && element.url).map((element, index) => {
                    return  <div className="col-md-4" key={element.url || index}>
                        <NewsItem title={element.title || "..."} description={element.description} imageUrl={element.urlToImage} newsUrl={element.url} date={element.publishedAt}/>
                    </div>
              } )}                 
            </div>
            </div>     
            </InfiniteScroll>


            {/* <div className='container d-flex justify-content-between'>
              <button disabled={this.state.page<=1} type="button" className="btn btn-dark" onClick={this.handlePreviousClick}>&larr; Previous</button>
              <button disabled={this.state.page>=totalPages} type="button" className="btn btn-dark" onClick={this.handleNextClick}>Next &rarr;</button>
            </div> */}
        </>
    );
  }
}

export default News