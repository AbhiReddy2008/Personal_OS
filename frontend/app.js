const loadingtext = document.getElementById("loading-text");
const text1 = "Loading ";
let index = 0;

function loadtext(){
    if(index < text1.length){
        loadingtext.innerHTML += text1.charAt(index);
        index++;
        setTimeout(loadtext,400);
    }
    else if((index - text1.length)%5 == 0){
        loadingtext.innerHTML = text1;
        index++;
        setTimeout(loadtext,400);
    }  
    else if(index >= text1.length){
        loadingtext.innerHTML += ".";
        index++;
        setTimeout(loadtext,400);
    }
}
loadtext();