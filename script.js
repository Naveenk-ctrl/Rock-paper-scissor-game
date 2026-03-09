const me=document.getElementById("y");
    const com=document.getElementById("c");
    const res=document.getElementById("result");
    const p=document.getElementById("score");
    
 let score = JSON.parse(localStorage.getItem("score")) || {
  wins: 0,
  loses: 0,
  tie: 0
};

    function aipick(){
      let rand=Math.random();
    let x='';
    if(rand>=0&& rand<1/3){
      x='rock';
    }
    else if(rand>=1/3 && rand<2/3)
    {
        x='paper';
    }
    else if(rand>=2/3&& rand<1)
    {
        x='scissor';
    }
    return x;
    }
    function check(value){
      let x=aipick();
    
    console.log(`computer prints:${x}`);
    me.innerHTML=`YOU: <img class="emojis1" src="assets/${value}.png" alt="${value}">`;
    com.innerHTML=`COMPUTER: <img class="emojis1" src="assets/${x}.png" alt="${x}">`;

   if(value==x){
    console.log('tie');
    res.innerHTML="TIE"
    score.tie++;

   }
  else if((value=='rock'&&x=='scissor')||(value=='paper'&&x=='rock')||(value=='scissor'&&x=='paper'))
  {
    console.log("you win");
    score.wins++;
    res.innerHTML="WIN";
  }
  else{
    console.log("you loose");
    res.innerHTML="LOSE";
    score.loses++;
  }
 localStorage.setItem("score",JSON.stringify(score));
  p.innerHTML=`Wins:${score.wins}  Losses:${score.loses}   Tie:${score.tie} `;
    }

//reset
function reset(){
  score.loses=0;
  score.tie=0;
  score.wins=0;
  localStorage.setItem("score",JSON.stringify(score));
  p.innerHTML=`Wins:${score.wins}  Losses:${score.loses}   Tie:${score.tie} `;
  res.innerHTML="start";
}