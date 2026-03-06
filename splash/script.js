var textWrapper = document.querySelector('.x .z');
textWrapper.innerHTML=textWrapper.textContent.replace(/\S/g, "<span class='letter'>$&</span>");

anime.timeline(
    {loop:true}
)
.add(
    {targets :'.x .letter',
        scale:[0,1],
        duration: 1500,
     elasticity:600,
     delay: (el, i) => 45 * (i+1)
  }).add({
    targets: '.x',
    opacity: 0,
    duration: 1000,
    easing: "easeOutExpo",
    delay: 1000
  });