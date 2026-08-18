document.getElementById("button").addEventListener("click",math);

function math()
{
    let a = Number(document.getElementById("n1").value);
    let b = Number(document.getElementById("n2").value);
    let sum = a +b ;

    document.getElementById("output").innerText = `Sum: ${sum}`;



    
}

function event() {
    alert('Thanks');
}

document.getElementsByClassName("btn")[0].addEventListener("click", event);

document.getElementById("e1").addEventListener(onmouseenter, alert('MOUSE ON ENTER'));