import React, { Component } from "react";

export class NewsItem extends Component {

    render() {
      let { title, description, imageUrl, newsUrl } = this.props;
    return (
      <div className="my-3">
        <div className="card">
          {/* <img src={imageUrl} className="card-img-top" alt="..." /> */}
          <img src={imageUrl ? imageUrl : "https://imgs.search.brave.com/sqVXgJHkEaTtHBQzIMPBc_JzUod2QGipYj3HQHSfLVs/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9tZWRp/YS5pc3RvY2twaG90/by5jb20vaWQvODUy/ODI1ODUyL3ZlY3Rv/ci9uZXdzLWJhY2tn/cm91bmQuanBnP3M9/NjEyeDYxMiZ3PTAm/az0yMCZjPWFuRGRG/aTZZMjhiMV94N2d6/YU5YVmk3VUZtUkFE/OWlOZklieG85WHE2/NW89"} className="card-img-top" alt="..."/>
          <div className="card-body">
                    <h5 className="card-title">{ title ?? "..."}</h5>
                    <p className="card-text">{(description ?? "...").slice(0, 90)}</p>
                    <a href={newsUrl} target="_blank" rel="noreferrer" className="btn btn-dark">Read more</a>
                    {/* <p>{ date }</p> */}
          </div>
        </div>
      </div>
    );
  }
}

export default NewsItem;
