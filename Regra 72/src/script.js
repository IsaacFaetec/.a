const JC = document.getElementById('JC');
const JI = document.getElementById('JI');
const TA = document.getElementById('TA');
const btnIn = document.getElementById('btnIn');
const btnL = document.getElementById('btnL');

let val, Inv, tx

btnIn.onclick = () =>{
    val = parseFloat(JC.value);
    tx = parseFloat(TA.value);
    tx = tx / 100
    Inv = val * tx
    JI.value = Inv + val
    JC.value = "";
    TA.value = "";
}

btnL.onclick = () =>{
    JI.value = "";
}

