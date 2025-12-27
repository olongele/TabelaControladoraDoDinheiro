function mostrar(input){
    const insDados = document.getElementById(input);
    //nota: este tipo de funcao só funciona
    //quando o elemento id está dentro da
    //função
    if(insDados.style.display=="block"){
        insDados.style.display="none";
    }else{
        insDados.style.display="block";
    }
    //return 0;
}
function enviar(){
    const selectM = document.getElementById("inputMes").value;
    const selectD = document.getElementById("inputDia").value;
    const valor = document.getElementById("inputValor").value;
    const casa = selectM+"-"+selectD;
    const celula = document.getElementById(casa);
    const mesesErrados = "fev,abr,jun,set,nov";
    const var1 = document.getElementById("var1").value;
    const var2 = document.getElementById("var2").value;
    const var3 = document.getElementById("var3").value;
    const val1 = document.getElementById("val1").value;
    const val2 = document.getElementById("val2").value;
    const val3 = document.getElementById("val3").value;
    let regex1 = new RegExp(var1,"gi");
    let regex2 = new RegExp(var2,"gi");
    let regex3 = new RegExp(var3,"gi");
    let res = document.getElementById("resposta");
    if(valor.includes(":")){
        try{
            let i = contarElemento(valor,":");
            let subValor = valor.split(":");
            let j = 0;
            let res2 = "";
            let res3 = "";
            let k = 0;
            let celula2 = "";//alert(i+" "+subValor[k][j]);
            while(k<i){
                subValor[k]+=":";
                //alert("tudo bem aqui");
                while(subValor[k][j]!=")"){
                    res2+=subValor[k][j];
                    j++;
                }while(subValor[k][j]!=":"){
                    res3+=subValor[k][j];
                    j++;
                }
                res2=res2.replace("k","").replace("(","");
                res3=res3.replace(")","");
                celula2=document.getElementById(res2);
                celula2.innerHTML=res3;
                k++;
                j*=0;
                res2="";res3="";
            }//alert(res3);
        }catch{
            let celula2 = document.getElementById(res);
            celula2.innerHTML = "ERRO"
        }
    }else if(!(mesesErrados.includes(selectM)&&selectD=="31")&&!(selectM=="fev"&&(selectD=="30"||selectD=="29"||selectD=="28"))){
        try{
            let bla_bla_bla = eval(valor.replace(regex3,val3).replace(regex2,val2).replace(regex1,val1).replace(document.getElementById("moeda").value,"").replace(/,/g,".").replace(/E/g,"10**").replace(/×/g,"*").replace(/÷/g,"/"));
            let codigoRapido = (bla_bla_bla+"").replace(".",",")+" "+document.getElementById("moeda").value;
            celula.innerHTML = codigoRapido;
            res.innerHTML += "k("+selectM+"-"+selectD+")"+codigoRapido+":";
        }catch{
            celula.innerHTML = "Erro";
        }
    }
   // alert(celula);
}
function adicionar(x){
    const var1 = document.getElementById("var1").value;
    const var2 = document.getElementById("var2").value;
    const var3 = document.getElementById("var3").value;
    let valor = document.getElementById("inputValor");
    let oper = "+×÷-%";
    let y = " "+document.getElementById("moeda").value;
    valor.value+=(oper.includes(valor.value[valor.value.length-1])&&oper.includes(x))?"":x;
    //alert(y);
}function adicionar2(x){
    let a = document.getElementById("var1").value;
    let b = document.getElementById("var2").value;
    let c = document.getElementById("var3").value;
    if(a===b||a===c||b===c){
        alert("ATENÇÃO : variaveis não se podem repetir");
    }else{
        if(x=="var1"){
            adicionar(document.getElementById("var1").value);
        }else if(x=="var2"){
            adicionar(document.getElementById("var2").value);
        }else{
            adicionar(document.getElementById("var3").value);
        }
    }
}
function apagar(){
    let valor = document.getElementById("inputValor");
    valor.value="";
}
function apagar2(){
    let valor = document.getElementById("inputValor");
    let res="";let i=0;while(valor.value.length-1>i){
        res+=valor.value[i];i++;
    }valor.value=res;
}
function contarElemento(str, elemento) {
    return str.split(elemento).length - 1;
}
function porNaBarraDeValor(){
    const codRap = document.getElementById("CodRap").value;
    adicionar(codRap);
}
function limparCelula(){
    const selectM = document.getElementById("inputMes").value;
    const selectD = document.getElementById("inputDia").value;
    let celula = document.getElementById(selectM+"-"+selectD);
    //alert("ok");
    celula.innerHTML = "";
}