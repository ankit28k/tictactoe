import React from "react";
import Square from "./square";
import { useState } from "react";

const Board  = () =>{

  const [state, setState] = useState(Array(9).fill(null));

  const [isXturn , setxturn] = useState(true)
  const handleclick = (index) =>{

    if(state[index] != null) return;
    const copystate = [...state];

    copystate[index] = isXturn ? 'X' : 'O' ;
    setState(copystate); 
    setxturn (!isXturn);

  }

  const checkwinner = () =>{
    const winnerarray = [
      [0,1,2] , [3,4,5] , [6,7,8] ,

      [0,3,6],[1,4,7] , [2,5,8] ,
      [0,4,8] ,[2,4,6] 
    ];

    for(let possible of winnerarray){
      const[a,b,c] = possible;
      if(state[a]===state[b] && state[b]===state[c]) {
        return state[a];
      }
    }

    return false;
  }

  const iswinner = checkwinner();

  const handlereset = () =>{
    setState(Array(9).fill(null));
  };

  return(
    <div className="board-container">
      {iswinner ? (<>{iswinner} won <button onClick={handlereset}>Play again</button></> ):(
      <>
      <h1>Player {isXturn ? "X" : "0"} move</h1>
      <div className="row">
        <Square onClick ={()=> handleclick(0)} value = {state[0]} />
        <Square onClick ={()=> handleclick(1)} value = {state[1]} />
        <Square onClick ={()=> handleclick(2)} value = {state[2]} />
      </div>
      <div className="row">
        <Square onClick ={()=> handleclick(3)} value = {state[3]} />
        <Square onClick ={()=> handleclick(4)} value = {state[4]} />
        <Square onClick ={()=> handleclick(5)} value = {state[5]} />
      </div>
      <div className="row">
        <Square onClick ={()=> handleclick(6)} value = {state[6]} />
        <Square onClick ={()=> handleclick(7)} value = {state[7]} />
        <Square onClick ={()=> handleclick(8)} value = {state[8]} />
      </div>
      </>)}
    </div>
  );
};

export default Board;