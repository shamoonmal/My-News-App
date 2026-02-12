import React, { Component } from "react";

export default class NewsItems extends Component {
  render() {
    let { title, description, imageUrl, newsUrl, author, date, source } =
      this.props;
    return (
      <>
        <div className="my-3">
          <div className="card">


            <div>
            <span 
            style={{display: 'flex', justifyContent: 'flex-end', position: 'absolute', right: '0'}}
            className=" badge rounded-pill p-2 bg-primary text-white  ">
              {source.slice(0, 5)}
              </span>
            </div>


            <img
              src={
                imageUrl
                  ? imageUrl
                  : "https://image.cnbcfm.com/api/v1/image/108255056-1769013549916-gettyimages-1521580109-dsc00409.jpeg?v=1769017056&w=1920&h=1080"
              }
              className="card-img-top"
              alt="..."
            />
            <div className="card-body">
              <h5 className="card-title">{title}</h5>
              <p className="card-text">{description}</p>
              <p className="card-text">
                <small className="text-body-secondary">
                  By {author ? author : "Unknown"} on{" "}
                  {new Date(date).toGMTString()}
                </small>
              </p>
              <a
                rel="noreferrer"
                href={newsUrl}
                target="_blank"
                className="btn btn-primary btn-sm"
              >
                Read More
              </a>
            </div>
          </div>
        </div>
      </>
    );
  }
}
