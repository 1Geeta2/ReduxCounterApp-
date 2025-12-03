import React, { Component } from 'react'

class Student extends Component {
    componentWillUnmount(){
        console.log("Component Will Unmount")
    }
  render() {
    return (
      <h1>Student</h1>
    )
  }
}

export default Student