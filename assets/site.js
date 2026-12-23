(function(){
  var root=document.documentElement, logo=document.getElementById("logo");
  /* intro: only on pages whose <head> adds the "intro" class (the home page) */
  if(root.classList.contains("intro")){
    var r=logo.getBoundingClientRect();
    var dx=innerWidth/2-(r.left+r.width/2), dy=innerHeight/2-(r.top+r.height/2);
    logo.style.transform="translate("+dx+"px,"+dy+"px) scale(2.8)";
    setTimeout(function(){root.classList.add("play");logo.style.transform="";},1100);
    setTimeout(function(){root.classList.remove("intro","play");},2300);
  }
  /* // dropdown */
  var menu=document.getElementById("menu"), btn=document.getElementById("menuBtn");
  function set(open){menu.classList.toggle("open",open);btn.setAttribute("aria-expanded",open)}
  btn.addEventListener("click",function(){set(!menu.classList.contains("open"))});
  document.addEventListener("click",function(e){if(!menu.contains(e.target))set(false)});
  document.addEventListener("keydown",function(e){if(e.key==="Escape"){set(false);btn.focus()}});
  /* mark the current service in the dropdown */
  document.querySelectorAll(".panel a").forEach(function(a){
    if(a.pathname===location.pathname)a.setAttribute("aria-current","page");
  });
})();
