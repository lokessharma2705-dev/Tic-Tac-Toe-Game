let boxes=document.querySelectorAll(".B0");//boxes ek array ban gya hai jismai bahot sare box hai B0 id ke



let rbtn=document.querySelector("#resetbtn");
let nbtn=document.querySelector("#ngame");
let para=document.querySelector("#win");
let msg=document.querySelector(".msg-container");

let turn=0;


let arrwin = [
  [0,1,2],
  [3,4,5],
  [6,7,8],
  [0,3,6],
  [1,4,7],
  [2,5,8],
  [0,4,8],
  [2,4,6]
];

// for each loop lagaynge boxes array pe then har box pe event lagayenge click wala
boxes.forEach((box)=>{
      box.addEventListener("click",()=>{
         if(turn===0){
            box.innerText="O";
            turn=1;
         }
         else {
            box.innerText="X";
         turn=0;
         }

         checkWinner();// yeh funtion hmne yahan issiliye banaya h kyuki jb b bhi button click ho hm yeh check kar sakte ki winner mil gya h ya nhii
      }); 
});

let b=0;

const count =()=>{
     b++;
   console.log(b);
   if(b==9){
      draw();
   }
}
boxes.forEach((box)=>{
    box.addEventListener("click",count)
});

const checkWinner =()=>{
   for(let newarr of arrwin){
   let p1=(boxes[newarr[0]]).innerText;
   let p2=(boxes[newarr[1]]).innerText;
   let p3=(boxes[newarr[2]]).innerText;
   

   if(p1!=""&&p2!=""&&p3!=""){
      if(p1==p2&&p2==p3){
         console.log("winner",p1);
         showWinner(p1);
      }
   }
}};
const showWinner=(p1)=>{
     para.innerText=`Congratualtions,Winner is ${p1}`;
     msg.classList.remove("hide");
     btndisable();
}
const draw=()=>{
     para.innerText=`The Game is draw`;
     msg.classList.remove("hide");
     btndisable();
}
const btndisable=()=>{
   for(let box of boxes){
          box.disabled="true";
   }
}

const newGame=()=>{
   turn=0;
   enableBoxes();
   
}
const enableBoxes=()=>{
   for(let box of boxes){
           
          box.innerText="";
          box.disabled=false;
         
   }
    msg.classList.add("hide");
}
const reset=()=>{
       turn=0;
       for(let box of boxes){
         box.innerText="";
       }
}

nbtn.addEventListener("click",newGame);
rbtn.addEventListener("click",reset);
