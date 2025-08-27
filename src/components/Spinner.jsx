import React, { Component } from 'react'
import Funnel from './Funnel.gif';

export class Spinner extends Component {
  render() {
    return (
      <div>
        <img src={Funnel} alt="spinner" />
      </div>
    )
  }
}

export default Spinner;
