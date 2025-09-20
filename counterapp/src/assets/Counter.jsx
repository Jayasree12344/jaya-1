import React, { Component } from 'react'

export class Counter extends Component {
    state={count:0}
    increment=()=>{
        this.setState({count:this.state.count+1})
    }
  render() {
    return (
      <div>
        <h1>counter:{this.state.count}</h1>
        <button onclick={this.increment}>Increment</button>
      </div>
    )
  }
}

export default Counter
