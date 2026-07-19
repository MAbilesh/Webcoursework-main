const arrows = document.querySelectorAll(".arrow");
const movieLists = document.querySelectorAll(".movie-list");

arrows.forEach((arrow,i)=>{
    const itemNumber = movieLists[i].querySelectorAll("img").length;
    let clickCounter = 0; 
    arrow.addEventListener("click",()=>{
        clickCounter++;
        if(itemNumber- (5+clickCounter)>=0){
            movieLists[i].style.transform=`translateX(${ 
                movieLists[i].computedStyleMap().get("transform")[0].x.value-300
        }px)`
    }else{
        movieLists[i].style.transform = "translateX(0)"
        clickCounter = 0;
    }
    });
    console.log(movieLists[i].querySelectorAll("img").length) 
});

// adding darkmode with js

const ball = document.querySelector(".toggle-ball");
const items = document.querySelectorAll(
    ".contaier,.movie-title,.navbar-container,.sidebar,.left-menu-icon,.toggle,.toggle-ball"
    );

ball.addEventListener("click",()=>{
    items.forEach(item=>{
        item.classList.toggle("active")
    })
    ball.classList.toggle("active");
})

        