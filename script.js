const cells=document.querySelectorAll(".cell");
const player=document.querySelector("#player");  //varible that store the container these all container prsent in object document created by browser;
const resetbtn=document.querySelector("#resetbtn");
console.log(resetbtn , player , cells);

let currentPlayer="X";   // initialize the player
let board=["" ,"" , "" , "" , "" , "" ,"" ,"" , ""];   //to store the board view after every input;

let running=true;      // flag that game is currently running or not

const winCondition=[
    [0,1,2],
    [3,4,5],
    [6,7,8],
    [0,3,6],
    [1,4,7],
    [2,5,8],
    [0,4,8],
    [2,4,6]
];

cells.forEach((cell) => cell.addEventListener("click",(e) =>{cellclicked(e.target)}));  //as cells is a contain there will forEach loop on object and it will give cell element which is further passed to eventlistener on click browser will create an event object e.target is element on which action is performed  so there is event listner function on each cell
resetbtn.addEventListener("click" , resetgame);

function cellclicked(cell){
    let index=cell.getAttribute("data-index");
    if(board[index]!="" || !running){
        return;
    }

    updatecell(cell ,index);
    checkwinner();

}

function updatecell(cell ,index){
    board[index]=currentPlayer;
    cell.textContent=currentPlayer;

}

function checkwinner(){
    let won=false;

    for(let condition of winCondition){
        let [a,b,c]=condition;
        if(board[a] && board[a]===board[b] && board[b]===board[c]){
            won=true;
            break;
        }
    }

    if(won){
        player.textContent=`🏆🏆player ${currentPlayer} won!🏆🏆🎉`;
        running=false;
    }
    else if(!board.includes("")){
        player.textContent=`Its Draw`;
        running = false;
    }

    else{
        changeplayer();
    }
}

function changeplayer(){
    currentPlayer=currentPlayer==="X"? "O" : "X";
    player.textContent=`Player ${currentPlayer}'s turn`; 
}

function resetgame(){
    board=["" , "" , "" , "" , "" , "" , "" , "" , "" ];
    currentPlayer="X";
    running=true;
    cells.forEach(cell=> cell.textContent="");
    player.textContent=`Player ${currentPlayer}'s turn`;
}
