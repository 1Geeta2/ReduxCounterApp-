import React, { Component, lazy, Suspense } from "react";
import Student from "./Student";
// import Student from './Student';

const StudentData = lazy(() => import("./Student"));

export default class Test extends Component {
  constructor() {
    super();
    // this.state = {
    //   count :1
    // }

    this.state = {
      show: "false",
    };
    console.log("constructor");
    // const obj ={
    //     data:this.state
    // }
  }

  componentDidMount() {
    console.log("Component Did Mount");
  }
  componentDidUpdate() {
    console.log("Component Did Update");
  }
  render() {
    console.log("render");
    return (
      <>
        <div>
          <h1> Component Life Cycle Methods</h1>
          <h2>3 Phases of Componet Life Cycle</h2>
          <h4>Component Will Unmount</h4>
          <h4>Lazy Loading</h4>
          {this.state.show ? 
            <Suspense fallback={<h1>Loading.......</h1>}>
              
              <StudentData />
            </Suspense>
           : 
            "Child Component"
          }


          <button onClick={() => this.setState({ show: !this.state.show })}>
            Toggle
          </button>
          {/* <h4>count : {this.state.count}</h4>
        <button onClick={()=>this.setState({count: 1})}>Increment</button> */}
          {/* <button style={{backgroundColor:" #920545aa", border:"3px solid black",fontSize:"24px"}}>Load Component</button><br/><br/>
        <button style={{backgroundColor:" #920545aa", border:"3px solid black",fontSize:"24px"}}>Update Component</button><br/><br/>
        <button style={{backgroundColor:" #920545aa", border:"3px solid black",fontSize:"24px"}}>Remove (unMount) Component</button> */}
        </div>
      </>
    );
  }
}
