import React, { Component } from 'react'
import loading from './loading_gray (1).gif'

export default class Spinner extends Component {
  render() {
    return (
      <div className="text-center my-3 f-sm">
        <img className='my-3' style={{width: "40px"}} src={loading} alt="./loading" />
      </div>
    )
  }
}
