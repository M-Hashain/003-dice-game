let result = document.querySelector("#result")

function play(){
    let dicenumber = Math.floor(Math.random() *6) +1
    
    if(dicenumber == 1){
result.innerHTML = `<img src ="download.png" alt="">`
    }
    else if(dicenumber == 2){
        result.innerHTML = `<img src="download (1).png" alt="">`
    }
    else if(dicenumber == 3){
        result.innerHTML = `<img src="download (2).png" alt="">`
    }
    else if(dicenumber == 4){
        result.innerHTML = `<img src="images.png" alt="">`
    }
    else if(dicenumber == 5){
        result.innerHTML = `<img src="download (4).png" alt="">`
    }
    else if(dicenumber == 6){
        result.innerHTML = `<img src="download (3).png" alt="">`
    }
    else{
        result.innerHTML= prompt("error")
    }

    
    
}