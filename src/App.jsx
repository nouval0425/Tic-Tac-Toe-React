/* eslint-disable react-hooks/rules-of-hooks */
/* eslint-disable react-refresh/only-export-components */
/* eslint-disable no-useless-assignment */
import { useState } from 'react'

// butuh destructoring supaya dapat langsung membuat object
function Kotak ({value,onSquareClick}){
  return <button className='kotak' onClick={onSquareClick}>
    {value}
    </button>
}

//untuk supaya ganti ganti maka harus fitting up ke atas/ buat supaya si board tau
function Board({xIsNext, squares, onPlay}) {

  function handleClick(i){
    if (squares[i] || calculateWinner (squares)) return; //jika menang maka tidak bisa dipencet lagi

    const nextSquares=squares.slice();
    nextSquares[i]=xIsNext ? 'X' : 'O'

    onPlay(nextSquares);

  }
  const winner =calculateWinner(squares);

  let status ='';
  if(winner){
    status = "The winner Is : " + winner
  }else{
    status ="Next is : " + (xIsNext ? 'X' : 'O')
  }

  return(
  <>
  <div className='status'>{status}</div>
  <div className='border'>
    <Kotak value={squares[0]} onSquareClick={() => handleClick(0)}/>
    <Kotak value={squares[1]} onSquareClick={() => handleClick(1)}/>
    <Kotak value={squares[2]} onSquareClick={() => handleClick(2)}/>
    <Kotak value={squares[3]} onSquareClick={() => handleClick(3)}/>
    <Kotak value={squares[4]} onSquareClick={() => handleClick(4)}/>
    <Kotak value={squares[5]} onSquareClick={() => handleClick(5)}/>
    <Kotak value={squares[6]} onSquareClick={() => handleClick(6)}/>
    <Kotak value={squares[7]} onSquareClick={() => handleClick(7)}/>
    <Kotak value={squares[8]} onSquareClick={() => handleClick(8)}/>
  </div>
    </>
  )
}

//kita lifting up untuk supaya tau histroynya
export default function game(){
  const [history, setHistory]=useState([Array(9).fill(null)]);
  const [currentMove, setCurrentMove]=useState(0);
  const xIsNext =currentMove % 2 === 0 ;  
  const currentSquares =history[currentMove];

  //fungis untuk menyimpan dan membuat array baru
  function handlePlay(nextSquares){
    const nextHistory =[...history.slice(0, currentMove + 1), nextSquares]
    setHistory(nextHistory )
    setCurrentMove(nextHistory.length -1)
   
  }

  function jumpTo(nextMove){
    setCurrentMove(nextMove)
  
  }

  const moves =history.map((squares, move) => {
    let description ='';

  if(move > 0){
    description = 'game #'+ move

  }else{
    description = 'go to game start'
  }
  return(
    <li key={move}>
      <button onClick={() => jumpTo(move)}>{description}</button>
    </li>
  )

});

  return(
  <div className='game'>
    <div >
      <Board xIsNext={xIsNext} squares={currentSquares} onPlay={handlePlay} />
    </div>
      <div className='game-info'>
        <ol>{moves}</ol>
      </div>
  </div>

  )
}


//logika menang dan keadaan saat menang
function calculateWinner(squares){
  const lines =[
    [0,1,2],
    [3,4,5],
    [6,7,8],
    [0,3,6],
    [1,4,7],
    [2,5,8],
    [0,4,8],
    [2,4,6]
  ];

  for(let i=0 ; i < lines.length; i++){
    const [a,b,c]=lines[i];

    if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]){
      return squares[a];
    }
  }

return false;
}


