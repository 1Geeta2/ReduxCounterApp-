import React from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { decrement, increment, reset } from './CounterSlice'

export function Counter() {
  const count = useSelector((state) => state.counter.value)
  const dispatch = useDispatch()

  return (
    <div>
      <div>
        <h1>Redux</h1>
        <button style={{backgroundColor:" #920545aa", border:"2px solid black",marginRight:"20px"}}
          aria-label="Increment value"
          onClick={() => dispatch(increment())}
        >
          Increment
        </button>   
        <span style={{fontSize:"25px", border:"2px solid black",padding:"2px"}}>{count}</span>

{/* testin */}
        <button style={{backgroundColor:" #920545aa", border:"2px solid black",marginLeft:"20px"}}
          aria-label="Decrement value"
          onClick={() => dispatch(decrement())}
        >
          Decrement
        </button> <br/> <br/>

        {/* testing 2git ls */ }

        <button style={{backgroundColor:" #920545aa", border:"3px solid black",fontSize:"24px"}}
          aria-label="Reset"
          onClick={() => dispatch(reset())}
        >
          Reset
        </button>
      </div>
    </div>
  )
}