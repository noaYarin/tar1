import React, { Component } from "react";
import LikeDisplay from "./LikeDisplay";

const divStyle = {
  width: "100vw",
  textAlign: "center",
};

export default class Post extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      isLiked: false,
      likeCount: 0,
    };
  }

  toggleLike = () => {
    this.setState((prevState) => ({
      isLiked: !prevState.isLiked,
      likeCount: prevState.isLiked
        ? prevState.likeCount - 1
        : prevState.likeCount + 1,
    }));
  };

  render() {
    return (
      <div style={divStyle}>
        <h3>Post for example</h3>
        <LikeDisplay
          isLiked={this.state.isLiked}
          likeCount={this.state.likeCount}
        />
        <button onClick={this.toggleLike}>
          {this.state.isLiked ? "Unlike" : "Like"}
        </button>
      </div>
    );
  }
}
