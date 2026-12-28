
import React, { Component } from 'react';
import './ContentRating.css';

class ContentRating extends Component {
   constructor() {
    super();
    this.state = {
      likes: 0,
      dislikes: 0,
      totalRatings: 0,

      handleLike:() => {
        this.setState((prevState) => ({
          likes: prevState.likes + 1
        }));
      },

      handleDislike:() => {
        this.setState((prevState) => ({
          dislikes: prevState.dislikes + 1
        }));
      },

      handleTotal:() => {
        this.setState((prevState) => ({
          totalRatings: prevState.likes + prevState.dislikes
        }));
      }
  }
    }

  render() {
    return (
     <>
     <div className='content-rating'>
        <p>
        Cute and funny cat.
        </p>

        <div className='rating-buttons'>
           <button className="like-button" onClick={() => { this.state.handleLike(); this.state.handleTotal(); }}>
            Like ({this.state.likes})

          </button>
          <button className="dislike-button" onClick={() => { this.state.handleDislike(); this.state.handleTotal(); }}>
            Dislike ({this.state.dislikes})
        </button>
        </div>

        <div className='total-ratings'>
          <p>Total Ratings: {this.state.totalRatings}</p>
        </div>
     </div>
    


     </>
    );

  }
}

export default ContentRating;
