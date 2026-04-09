let options=document.querySelectorAll(".box");
let elements=["stone","paper","scissor"];
let genEle=(indx)=>{
    let c_indx=Math.floor(Math.random()*3);
    let ele=document.querySelectorAll(".display");
    ele[0].style.display="none";
    ele[1].style.display="flex";
    let left=document.getElementById("left");
    left.firstChild.setAttribute("src",`${elements[indx]}_left.png`);
    let right=document.getElementById("right");
    right.lastChild.setAttribute("src",`${elements[c_indx]}_right.png`);
    return c_indx;
}
let check=(c_indx,indx)=>{
    if(c_indx===indx) return "D";
    else if((indx===1 && c_indx==0) || (indx===0 && c_indx==2) || (indx===2 && c_indx==1)) return "W";
    else return "L";
}
let Print=(res)=>{
    let ele=document.querySelector(".result");
    ele.style.display="flex";
    if(res==="W") {
        ele.style.color="green";
        ele.innerText="Congrat's You Win's.";
    }
    else if(res==="D") {
        ele.style.color="black";
        ele.innerText="Match Draw! Play gain.";
    }
    else {
        ele.style.color="red";
        ele.innerText="You Loss the match.";
    }
}
let updRes=(res)=>{
    let ele=document.querySelectorAll(".board");
    if(res==="W") ele[0].innerText=1+Number(ele[0].innerText);
    else if(res==="L") ele[1].innerText=1+Number(ele[1].innerText);
    if(ele[0].innerText==="20"){
        alert("Congratulation! You Win the match.");
        reset();
    }
    else if(ele[1].innerText==="20"){
        alert("You Loss the match.");
        reset();
    }
}
options.forEach((option,indx)=>{
    option.addEventListener("click",()=>{
        let c_indx=genEle(indx);
        let result=check(c_indx,indx);
        Print(result);
        updRes(result);
    });
});
let reset=()=>{
    let ele=document.querySelectorAll(".display");
    ele[0].style.display="flex";
    ele[1].style.display="none";
    let result=document.querySelector(".result");
    result.style.display="none";
    let points=document.querySelectorAll(".board");
    points[0].innerText="0";
    points[1].innerText="0";
}
document.querySelector(".btn").addEventListener("click",reset);
