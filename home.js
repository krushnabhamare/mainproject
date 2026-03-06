
          //nav bar 
        //1
          function changeColors() {
          document.getElementById("myDiv").classList.add("baaar");
        }
          function changeColor() {
          document.getElementById("myDiv").style.color = "black";
          document.getElementById("myDiv1").style.color = "white";
          document.getElementById("myDiv2").style.color = "white";
          
          document.getElementById("barselector").style.transform = "translateX(-110px)";
          document.getElementById("barselector1").style.transform = "translateX(-110px)";
          document.getElementById("barselector2").style.transform = "translateX(-110px)";
          document.getElementById("barselector3").style.transform = "translateX(-110px)";
          document.getElementById("barselector4").style.transform = "translateX(-110px)";
          document.getElementById("barselector5").style.transform = "translateX(-110px)";

          }

        //2
         function changeColor1() {
          document.getElementById("myDiv").style.color = "white";
          document.getElementById("myDiv1").style.color = "black";
          document.getElementById("myDiv2").style.color = "white";
          document.getElementById("barselector").style.transform = "translateX(0px)";
          document.getElementById("barselector1").style.transform = "translateX(0px)"
          document.getElementById("barselector2").style.transform = "translateX(0px)"
          document.getElementById("barselector3").style.transform = "translateX(0px)"
          document.getElementById("barselector4").style.transform = "translateX(0px)"
          document.getElementById("barselector5").style.transform = "translateX(0px)"

          }

        //3
          function changeColor2() {
          document.getElementById("myDiv").style.color = "white";
          document.getElementById("myDiv1").style.color = "white";
          document.getElementById("myDiv2").style.color = "black";
          document.getElementById("barselector").style.transform = "translateX(110px)";
          document.getElementById("barselector1").style.transform = "translateX(110px)";
          document.getElementById("barselector2").style.transform = "translateX(110px)";
          document.getElementById("barselector3").style.transform = "translateX(110px)";
          document.getElementById("barselector4").style.transform = "translateX(110px)";
          document.getElementById("barselector5").style.transform = "translateX(110px)";
          }

//extend first page screen
function extendd() {
          document.getElementById("MORE").style.display = "none";
          document.getElementById("afterclickscreen").style.height = "200vh";
           document.getElementById("nextscreeneffect").style.display = "block";
          document.getElementById("nextscreeneffect1").style.display = "block";    
}

//change shose  and text location
function extendtranslate() {

  document.getElementById("nk1").style.transform = "translateX(5vw)";
  document.getElementById("nk2").style.transform = "translateX(4.6vw)";
  document.getElementById("nk3").style.transform = "translateX(5vw)";

  document.getElementById("shoinfo").style.transform = "translate(26vw,19vh)";
  document.getElementById("nklogo").style.opacity="0.1";
}

//change shose size and location , text on slide 3
function extendd2nd() {
  document.getElementById("afterclickscreen").style.height = "300vh";
    document.getElementById("afterclickscreen").style.transition = "1s";
  document.getElementById("shoinfo").style.transform = "translate(-18vw, 129vh)";
  document.getElementById("shoinfo").style.transition = "3.5s";
  document.getElementById("shoinfo").style.height = "50vh";
  document.getElementById("shoinfo").style.width = "52vw";
  document.getElementById("shoinfo").style.backgroundSize = "cover";

  document.getElementById("slidep").style.right = "4vw";
  document.getElementById("slidepp").style.right = "4vw";


  document.getElementById("belowtext1").style.top = "123vh";
  document.getElementById("belowtext1").style.left = "13vh";
  document.getElementById("belowtext1").style.display = "flex";
  document.getElementById("belowtext2").style.top = "111vh";
  document.getElementById("belowtext2").style.left = "14vh";
  document.getElementById("belowtext2").style.opacity = "1";
  document.getElementById("belowtext3").style.top = "113vh";
  document.getElementById("belowtext3").style.left = "20vh";
  document.getElementById("belowtext3").style.opacity = "1";
  document.getElementById("belowtext4").style.top = "123vh";
  document.getElementById("belowtext4").style.left = "24vh";
  document.getElementById("belowtext4").style.opacity = "1";
  document.getElementById("belowtext5").style.top = "143vh";
  document.getElementById("belowtext5").style.left = "13vh";
  document.getElementById("belowtext5").style.opacity = "1";
  document.getElementById("belowtext6").style.top = "162vh";
  document.getElementById("belowtext6").style.left = "3vh";
  document.getElementById("belowtext6").style.opacity = "1";
  document.getElementById("belowtext7").style.top = "180vh";
  document.getElementById("belowtext7").style.left = "-50vh";
  document.getElementById("belowtext7").style.opacity = "1";
  document.getElementById("closebar").style.width = "100%";
  document.getElementById("closebar").style.transition = "3s 3.5s";

  document.getElementById("belowtext1").style.transition = " 2s 3s";
    document.getElementById("belowtext2").style.transition = " 2s 3s";
     document.getElementById("belowtext3").style.transition = " 2s 3s";
      document.getElementById("belowtext4").style.transition = " 2s 3s";
       document.getElementById("belowtext5").style.transition = " 2s 3s";
        document.getElementById("belowtext6").style.transition = " 2s 3s";
         document.getElementById("belowtext7").style.transition = " 2s 3s";

  document.getElementById("footer").style.display = "flex"; 
  

}

function closeextendd2nd() {
  document.getElementById("afterclickscreen").style.height = "200vh";
  document.getElementById("afterclickscreen").style.transition = "3s";
  
  document.getElementById("shoinfo").style.transform = "translate(26vw,19vh)";
  document.getElementById("shoinfo").style.transition = "1.5s";
  document.getElementById("shoinfo").style.height = "80vh";
  document.getElementById("shoinfo").style.width = "82vw";
  
  document.getElementById("slidep").style.right = "-20vw";
  document.getElementById("slidepp").style.right = "-20vw";


  document.getElementById("belowtext1").style.top = "135vh";
  document.getElementById("belowtext1").style.left = "13vh";
  document.getElementById("belowtext1").style.display = "none";
  document.getElementById("belowtext2").style.top = "124vh";
  document.getElementById("belowtext2").style.left = "14vh";
  document.getElementById("belowtext2").style.opacity = "0";
  document.getElementById("belowtext3").style.top = "123vh";
  document.getElementById("belowtext3").style.left = "20vh";
  document.getElementById("belowtext3").style.opacity = "0";
  document.getElementById("belowtext4").style.top = "130vh";
  document.getElementById("belowtext4").style.left = "20vh";
  document.getElementById("belowtext4").style.opacity = "0";
  document.getElementById("belowtext5").style.top = "145vh";
  document.getElementById("belowtext5").style.left = "5vh";
  document.getElementById("belowtext5").style.opacity = "0";
  document.getElementById("belowtext6").style.top = "162vh";
  document.getElementById("belowtext6").style.left = "-18vh";
  document.getElementById("belowtext6").style.opacity = "0";
  document.getElementById("belowtext7").style.top = "180vh";
  document.getElementById("belowtext7").style.left = "-60vh";
  document.getElementById("belowtext7").style.opacity = "0";
  document.getElementById("closebar").style.width = "0%";
  document.getElementById("closebar").style.transition = "1s";
  document.getElementById("footer").style.display = "none"; 

   document.getElementById("belowtext1").style.transition = "3s";
    document.getElementById("belowtext2").style.transition = "3s";
     document.getElementById("belowtext3").style.transition = "3s";
      document.getElementById("belowtext4").style.transition = "3s";
       document.getElementById("belowtext5").style.transition = "3s";
        document.getElementById("belowtext6").style.transition = "3s";
         document.getElementById("belowtext7").style.transition = "3s";
}


//------------------------------------------------------------------------------------------------------------------------------page 1

//shose 1
function shose1() {
  document.getElementById("b").style.opacity = "1";
  document.getElementById("b").style.transition = "0.1s";
  // document.getElementById("bb1").style.top = "-57.5vh";
  // document.getElementById("bb1").style.left = "-39.5vw";
   document.getElementById("bb1").style.transform = "translate(-48vw,-50vh)";
  document.getElementById("bb1").style.rotate = "48deg";
  document.getElementById("bb1").style.transition = "2.5s";

  // document.getElementById("bb2").style.top = "23vh";
  // document.getElementById("bb2").style.left = "24.6vw";
    document.getElementById("bb2").style.transform = "translate(24.6vw,23vh)";
  document.getElementById("bb2").style.rotate = "-25deg";
  document.getElementById("bb2").style.transition = "2.5s";

  // document.getElementById("bb3").style.top = "-57vh";
  // document.getElementById("bb3").style.left = "94.2vw";
  document.getElementById("bb3").style.rotate = "-25deg";
  document.getElementById("bb3").style.transition = "2.5s";
  document.getElementById("bb3").style.transform = "translate(100vw,0vh)";

  document.getElementById("bt1").style.display = "none";
  document.getElementById("bt2").style.display = "flex";
  document.getElementById("bt3").style.display = "none";

  document.getElementById("c").style.opacity = "0";
  document.getElementById("c").style.transition = "0.1s";

  //for add to fav hearts
  document.getElementById("h1").style.display = "none";
  document.getElementById("h2").style.display = "flex";
  document.getElementById("h3").style.display = "none";

  //for add to fav cart
    document.getElementById("cart1").style.display = "none";
    document.getElementById("cart2").style.display = "flex";
    document.getElementById("cart3").style.display = "none";

  // next btn
  document.getElementById("bbt1").style.display = "flex";
  document.getElementById("bbt2").style.display = "none";
  document.getElementById("bbt3").style.display = "none";

  // document.getElementById("shosepage1").style.backgroundColor = "linear-gradient(to bottom, #393939,rgb(198, 162, 175),rgb(219, 150, 175))";
  document.getElementById("shosepage1").style.background = "linear-gradient(to bottom,#393939,rgb(171, 148, 153),#FFC0CB)";
  document.getElementById("shosepage1").style.transition = "1.5s";
}



function shose2() {
  document.getElementById("c").style.opacity = "1";
  document.getElementById("c").style.transition = "0.1s";
  document.getElementById("a").style.opacity = "0";
  document.getElementById("a").style.transition = "0.1s";

  // document.getElementById("bb2").style.top = "-57.5vh";
  // document.getElementById("bb2").style.left = "-39.5vw";
  document.getElementById("bb2").style.transform = "translate(-48vw,-50vh)";
  document.getElementById("bb2").style.rotate = "48deg";
  document.getElementById("bb2").style.transition = "2.5s";

  // document.getElementById("bb3").style.top = "23vh";
  // document.getElementById("bb3").style.left = "24.6vw";
   document.getElementById("bb3").style.transform = "translate(24.6vw,23vh)";
  document.getElementById("bb3").style.rotate = "-25deg";
  document.getElementById("bb3").style.transition = "2.5s";

  // document.getElementById("bb1").style.top = "-57vh";
  // document.getElementById("bb1").style.left = "94.2vwvw";
    document.getElementById("bb1").style.transform = "translate(100vw,0vh)";
  document.getElementById("bb1").style.rotate = "-25deg";
  document.getElementById("bb1").style.transition = "2.5s";

  document.getElementById("bt1").style.display = "none";
  document.getElementById("bt2").style.display = "none";
  document.getElementById("bt3").style.display = "flex";

  document.getElementById("bb3").style.opacity = "1";

    //for add to fav hearts
    document.getElementById("h1").style.display = "none";
    document.getElementById("h2").style.display = "none";
    document.getElementById("h3").style.display = "flex";

    //for add to fav cart
    document.getElementById("cart1").style.display = "none";
    document.getElementById("cart2").style.display = "none";
    document.getElementById("cart3").style.display = "flex";
  // next btn
  document.getElementById("bbt1").style.display = "none";
  document.getElementById("bbt2").style.display = "none";
  document.getElementById("bbt3").style.display = "flex";

  document.getElementById("shosepage1").style.background = "linear-gradient(to bottom,#393939,rgb(129, 136, 172),rgb(71, 110, 217))";
  document.getElementById("shosepage1").style.transition = "1.5s";
}

function shose3() {
  document.getElementById("a").style.opacity = "1";
  document.getElementById("a").style.transition = "0.1s";
  document.getElementById("b").style.opacity = "0";
  document.getElementById("b").style.transition = "0.1s";

  // document.getElementById("bb3").style.top = "-57.5vh";
  // document.getElementById("bb3").style.left = "-39.5vw";
  document.getElementById("bb3").style.transform = "translate(-48vw,-50vh)";
  document.getElementById("bb3").style.rotate = "48deg";
  document.getElementById("bb3").style.transition = "2.5s";

  // document.getElementById("bb1").style.top = "23vh";
  // document.getElementById("bb1").style.left = "24.6vw";
   document.getElementById("bb1").style.transform = "translate(24.6vw,23vh)";
  document.getElementById("bb1").style.rotate = "-25deg";
  document.getElementById("bb1").style.transition = "2.5s";

  // document.getElementById("bb2").style.top = "-57vh";
  // document.getElementById("bb2").style.left = "94.2vwvw";
    document.getElementById("bb2").style.transform = "translate(100vw,0vh)";
  document.getElementById("bb2").style.rotate = "-25deg";
  document.getElementById("bb2").style.transition = "2.5s";

  document.getElementById("bt1").style.display = "flex";
  document.getElementById("bt2").style.display = "none";
  document.getElementById("bt3").style.display = "none";

  //for add to fav hearts
  document.getElementById("h1").style.display = "flex";
  document.getElementById("h2").style.display = "none";
  document.getElementById("h3").style.display = "none";

  //for add to fav cart
    document.getElementById("cart1").style.display = "flex";
    document.getElementById("cart2").style.display = "none";
    document.getElementById("cart3").style.display = "none";

  // next btn
  document.getElementById("bbt1").style.display = "none";
  document.getElementById("bbt2").style.display = "flex";
  document.getElementById("bbt3").style.display = "none";
  document.getElementById("shosepage1").style.background = "linear-gradient(to bottom, #393939, #a5ab94,#F5F5DC)";
  document.getElementById("shosepage1").style.transition = "1.5s";
}


// shose back










function shoseb1() {
  document.getElementById("a").style.opacity = "1";
  document.getElementById("a").style.transition = "0.1s";
  document.getElementById("c").style.opacity = "0";
  document.getElementById("c").style.transition = "0.1s";

  // document.getElementById("bb1").style.top = "-57.5vh";
  // document.getElementById("bb1").style.left = "-39.5vw";
   document.getElementById("bb1").style.transform = "translate(24.6vw,23vh)";
  document.getElementById("bb1").style.rotate = "-25deg";
  document.getElementById("bb1").style.transition = "2.5s";

  // document.getElementById("bb2").style.top = "23vh";
  // document.getElementById("bb2").style.left = "24.6vw";
    document.getElementById("bb2").style.transform = "translate(100vw,0vh)";
  document.getElementById("bb2").style.rotate = "-25deg";
  document.getElementById("bb2").style.transition = "2.5s";

  // document.getElementById("bb3").style.top = "-57vh";
  // document.getElementById("bb3").style.left = "94.2vw";
  document.getElementById("bb3").style.rotate = "48deg";
  document.getElementById("bb3").style.transition = "2.5s";
  document.getElementById("bb3").style.transform = "translate(-48vw,-50vh)";

  document.getElementById("bbt1").style.display = "none";
  document.getElementById("bbt2").style.display = "flex";
  document.getElementById("bbt3").style.display = "none";

  document.getElementById("shosepage1").style.background = "linear-gradient(to bottom, #393939, #a5ab94,#F5F5DC)";
  document.getElementById("shosepage1").style.transition = "1.5s";


  // pre
  document.getElementById("bt1").style.display = "none";
  document.getElementById("bt2").style.display = "none";
  document.getElementById("bt3").style.display = "flex";

  
  
  

}

function shoseb2() {
  document.getElementById("c").style.opacity = "1";
  document.getElementById("c").style.transition = "0.1s";
  document.getElementById("b").style.opacity = "0";
  document.getElementById("b").style.transition = "0.1s";

  // document.getElementById("bb2").style.top = "-57.5vh";
  // document.getElementById("bb2").style.left = "-39.5vw";
  document.getElementById("bb3").style.transform = "translate(24.6vw,23vh)";
  document.getElementById("bb3").style.rotate = "-25deg";
  document.getElementById("bb3").style.transition = "2.5s";

  // document.getElementById("bb2").style.top = "23vh";
  // document.getElementById("bb2").style.left = "24.6vw";
    document.getElementById("bb1").style.transform = "translate(100vw,0vh)";
  document.getElementById("bb1").style.rotate = "-25deg";
  document.getElementById("bb1").style.transition = "2.5s";

  // document.getElementById("bb3").style.top = "-57vh";
  // document.getElementById("bb3").style.left = "94.2vw";
  document.getElementById("bb2").style.rotate = "48deg";
  document.getElementById("bb2").style.transition = "2.5s";
  document.getElementById("bb2").style.transform = "translate(-48vw,-50vh)";

  document.getElementById("bbt1").style.display = "none";
  document.getElementById("bbt2").style.display = "none";
  document.getElementById("bbt3").style.display = "flex";

  document.getElementById("bb3").style.opacity = "1";
// pre

document.getElementById("bt1").style.display = "none";
  document.getElementById("bt2").style.display = "flex";
  document.getElementById("bt3").style.display = "none";
  
  document.getElementById("shosepage1").style.background =  "linear-gradient(to bottom,#393939,rgb(129, 136, 172),rgb(71, 110, 217))";
  document.getElementById("shosepage1").style.transition = "1.5s";

  
}

function shoseb3() {
  document.getElementById("b").style.opacity = "1";
  document.getElementById("b").style.transition = "0.1s";
  document.getElementById("a").style.opacity = "0";
  document.getElementById("a").style.transition = "0.1s";

  // document.getElementById("bb3").style.top = "-57.5vh";
  // document.getElementById("bb3").style.left = "-39.5vw";
  document.getElementById("bb2").style.transform = "translate(24.6vw,23vh)";
  document.getElementById("bb2").style.rotate = "-25deg";
  document.getElementById("bb2").style.transition = "2.5s";

  // document.getElementById("bb2").style.top = "23vh";
  // document.getElementById("bb2").style.left = "24.6vw";
    document.getElementById("bb3").style.transform = "translate(100vw,0vh)";
  document.getElementById("bb3").style.rotate = "-25deg";
  document.getElementById("bb3").style.transition = "2.5s";

  // document.getElementById("bb3").style.top = "-57vh";
  // document.getElementById("bb3").style.left = "94.2vw";
  document.getElementById("bb1").style.rotate = "48deg";
  document.getElementById("bb1").style.transition = "2.5s";
  document.getElementById("bb1").style.transform = "translate(-48vw,-50vh)";

  document.getElementById("bbt1").style.display = "flex";
  document.getElementById("bbt2").style.display = "none";
  document.getElementById("bbt3").style.display = "none";
  // pre'

  document.getElementById("bt1").style.display = "flex";
  document.getElementById("bt2").style.display = "none";
  document.getElementById("bt3").style.display = "none";


   document.getElementById("shosepage1").style.background = "linear-gradient(to bottom,#393939,rgb(171, 148, 153),#FFC0CB)";
  document.getElementById("shosepage1").style.transition = "1.5s";  
  
}


// -------------------------------------------------------------------------------------------------------------------------------page 2

//shose 1
function xshose1() {
  document.getElementById("ba").style.opacity = "1";
  document.getElementById("ba").style.transition = "0.1s";
  // document.getElementById("bb1").style.top = "-57.5vh";
  // document.getElementById("bb1").style.left = "-39.5vw";
   document.getElementById("bb1a").style.transform = "translate(-48vw,-50vh)";
  document.getElementById("bb1a").style.rotate = "48deg";
  document.getElementById("bb1a").style.transition = "2.5s";

  // document.getElementById("bb2").style.top = "23vh";
  // document.getElementById("bb2").style.left = "24.6vw";
    document.getElementById("bb2a").style.transform = "translate(24.6vw,23vh)";
  document.getElementById("bb2a").style.rotate = "-25deg";
  document.getElementById("bb2a").style.transition = "2.5s";

  // document.getElementById("bb3").style.top = "-57vh";
  // document.getElementById("bb3").style.left = "94.2vw";
  document.getElementById("bb3a").style.rotate = "-25deg";
  document.getElementById("bb3a").style.transition = "2.5s";
  document.getElementById("bb3a").style.transform = "translate(100vw,0vh)";

  document.getElementById("bt1a").style.display = "none";
  document.getElementById("bt2a").style.display = "flex";
  document.getElementById("bt3a").style.display = "none";

  document.getElementById("ca").style.opacity = "0";
  document.getElementById("ca").style.transition = "0.1s";

  //for add to fav hearts
  document.getElementById("xh1").style.display = "none";
  document.getElementById("xh2").style.display = "flex";
  document.getElementById("xh3").style.display = "none";

  //for add to fav cart
    document.getElementById("xcart1").style.display = "none";
    document.getElementById("xcart2").style.display = "flex";
    document.getElementById("xcart3").style.display = "none";

  // next btn
  document.getElementById("bbt1a").style.display = "flex";
  document.getElementById("bbt2a").style.display = "none";
  document.getElementById("bbt3a").style.display = "none";

  // document.getElementById("shosepage1").style.backgroundColor = "linear-gradient(to bottom, #393939,rgb(198, 162, 175),rgb(211, 112, 112))";
  document.getElementById("shosepage2").style.background = "linear-gradient(to bottom, #393939,rgb(203, 126, 126),rgb(241, 72, 72))";
  document.getElementById("shosepage2").style.transition = "1.5s";
}

function xshose2() {
  document.getElementById("ca").style.opacity = "1";
  document.getElementById("ca").style.transition = "0.1s";
  document.getElementById("aa").style.opacity = "0";
  document.getElementById("aa").style.transition = "0.1s";

  // document.getElementById("bb2").style.top = "-57.5vh";
  // document.getElementById("bb2").style.left = "-39.5vw";
  document.getElementById("bb2a").style.transform = "translate(-48vw,-50vh)";
  document.getElementById("bb2a").style.rotate = "48deg";
  document.getElementById("bb2a").style.transition = "2.5s";

  // document.getElementById("bb3").style.top = "23vh";
  // document.getElementById("bb3").style.left = "24.6vw";
   document.getElementById("bb3a").style.transform = "translate(24.6vw,23vh)";
  document.getElementById("bb3a").style.rotate = "-25deg";
  document.getElementById("bb3a").style.transition = "2.5s";

  // document.getElementById("bb1").style.top = "-57vh";
  // document.getElementById("bb1").style.left = "94.2vwvw";
    document.getElementById("bb1a").style.transform = "translate(100vw,0vh)";
  document.getElementById("bb1a").style.rotate = "-25deg";
  document.getElementById("bb1a").style.transition = "2.5s";

  document.getElementById("bt1a").style.display = "none";
  document.getElementById("bt2a").style.display = "none";
  document.getElementById("bt3a").style.display = "flex";

  document.getElementById("bb3a").style.opacity = "1";

   //for add to fav hearts
    document.getElementById("xh1").style.display = "none";
    document.getElementById("xh2").style.display = "none";
    document.getElementById("xh3").style.display = "flex";

    //for add to fav cart
    document.getElementById("xcart1").style.display = "none";
    document.getElementById("xcart2").style.display = "none";
    document.getElementById("xcart3").style.display = "flex";

  // next btn
  document.getElementById("bbt1a").style.display = "none";
  document.getElementById("bbt2a").style.display = "none";
  document.getElementById("bbt3a").style.display = "flex";

  document.getElementById("shosepage2").style.background = "linear-gradient(to bottom,#393939,rgb(165, 107, 174),rgb(163, 23, 206))";
  document.getElementById("shosepage2").style.transition = "1.5s";
}

function xshose3() {
  document.getElementById("aa").style.opacity = "1";
  document.getElementById("aa").style.transition = "0.1s";
  document.getElementById("ba").style.opacity = "0";
  document.getElementById("ba").style.transition = "0.1s";

  // document.getElementById("bb3").style.top = "-57.5vh";
  // document.getElementById("bb3").style.left = "-39.5vw";
  document.getElementById("bb3a").style.transform = "translate(-48vw,-50vh)";
  document.getElementById("bb3a").style.rotate = "48deg";
  document.getElementById("bb3a").style.transition = "2.5s";

  // document.getElementById("bb1").style.top = "23vh";
  // document.getElementById("bb1").style.left = "24.6vw";
   document.getElementById("bb1a").style.transform = "translate(24.6vw,23vh)";
  document.getElementById("bb1a").style.rotate = "-25deg";
  document.getElementById("bb1a").style.transition = "2.5s";

  // document.getElementById("bb2").style.top = "-57vh";
  // document.getElementById("bb2").style.left = "94.2vwvw";
    document.getElementById("bb2a").style.transform = "translate(100vw,0vh)";
  document.getElementById("bb2a").style.rotate = "-25deg";
  document.getElementById("bb2a").style.transition = "2.5s";

  document.getElementById("bt1a").style.display = "flex";
  document.getElementById("bt2a").style.display = "none";
  document.getElementById("bt3a").style.display = "none";

  //for add to fav hearts
  document.getElementById("xh1").style.display = "flex";
  document.getElementById("xh2").style.display = "none";
  document.getElementById("xh3").style.display = "none";

  //for add to fav cart
    document.getElementById("xcart1").style.display = "flex";
    document.getElementById("xcart2").style.display = "none";
    document.getElementById("xcart3").style.display = "none";

  // next btn
  document.getElementById("bbt1a").style.display = "none";
  document.getElementById("bbt2a").style.display = "flex";
  document.getElementById("bbt3a").style.display = "none";
  document.getElementById("shosepage2").style.background = "linear-gradient(to bottom,#393939,rgb(116, 128, 187),rgb(65, 109, 229))";
  document.getElementById("shosepage2").style.transition = "1.5s";
}


// shose back











function xshoseb1() {
  document.getElementById("aa").style.opacity = "1";
  document.getElementById("aa").style.transition = "0.1s";
  document.getElementById("ca").style.opacity = "0";
  document.getElementById("ca").style.transition = "0.1s";

  // document.getElementById("bb1").style.top = "-57.5vh";
  // document.getElementById("bb1").style.left = "-39.5vw";
   document.getElementById("bb1a").style.transform = "translate(24.6vw,23vh)";
  document.getElementById("bb1a").style.rotate = "-25deg";
  document.getElementById("bb1a").style.transition = "2.5s";

  // document.getElementById("bb2").style.top = "23vh";
  // document.getElementById("bb2").style.left = "24.6vw";
    document.getElementById("bb2a").style.transform = "translate(100vw,0vh)";
  document.getElementById("bb2a").style.rotate = "-25deg";
  document.getElementById("bb2a").style.transition = "2.5s";

  // document.getElementById("bb3").style.top = "-57vh";
  // document.getElementById("bb3").style.left = "94.2vw";
  document.getElementById("bb3a").style.rotate = "48deg";
  document.getElementById("bb3a").style.transition = "2.5s";
  document.getElementById("bb3a").style.transform = "translate(-48vw,-50vh)";

  document.getElementById("bbt1a").style.display = "none";
  document.getElementById("bbt2a").style.display = "flex";
  document.getElementById("bbt3a").style.display = "none";

  document.getElementById("shosepage2").style.background = "linear-gradient(to bottom,#393939,rgb(116, 128, 187),rgb(65, 109, 229))";
  document.getElementById("shosepage2").style.transition = "1.5s";


  // pre
  document.getElementById("bt1a").style.display = "none";
  document.getElementById("bt2a").style.display = "none";
  document.getElementById("bt3a").style.display = "flex";

  
  
  

}

function xshoseb2() {
  document.getElementById("ca").style.opacity = "1";
  document.getElementById("ca").style.transition = "0.1s";
  document.getElementById("ba").style.opacity = "0";
  document.getElementById("ba").style.transition = "0.1s";

  // document.getElementById("bb2").style.top = "-57.5vh";
  // document.getElementById("bb2").style.left = "-39.5vw";
  document.getElementById("bb3a").style.transform = "translate(24.6vw,23vh)";
  document.getElementById("bb3a").style.rotate = "-25deg";
  document.getElementById("bb3a").style.transition = "2.5s";

  // document.getElementById("bb2").style.top = "23vh";
  // document.getElementById("bb2").style.left = "24.6vw";
    document.getElementById("bb1a").style.transform = "translate(100vw,0vh)";
  document.getElementById("bb1a").style.rotate = "-25deg";
  document.getElementById("bb1a").style.transition = "2.5s";

  // document.getElementById("bb3").style.top = "-57vh";
  // document.getElementById("bb3").style.left = "94.2vw";
  document.getElementById("bb2a").style.rotate = "48deg";
  document.getElementById("bb2a").style.transition = "2.5s";
  document.getElementById("bb2a").style.transform = "translate(-48vw,-50vh)";

  document.getElementById("bbt1a").style.display = "none";
  document.getElementById("bbt2a").style.display = "none";
  document.getElementById("bbt3a").style.display = "flex";

  document.getElementById("bb3a").style.opacity = "1";
// pre

document.getElementById("bt1a").style.display = "none";
  document.getElementById("bt2a").style.display = "flex";
  document.getElementById("bt3a").style.display = "none";
  
  document.getElementById("shosepage2").style.background = "linear-gradient(to bottom,#393939,rgb(165, 107, 174),rgb(163, 23, 206))";
  document.getElementById("shosepage2").style.transition = "1.5s";

  
}

function xshoseb3() {
  document.getElementById("ba").style.opacity = "1";
  document.getElementById("ba").style.transition = "0.1s";
  document.getElementById("aa").style.opacity = "0";
  document.getElementById("aa").style.transition = "0.1s";

  // document.getElementById("bb3").style.top = "-57.5vh";
  // document.getElementById("bb3").style.left = "-39.5vw";
  document.getElementById("bb2a").style.transform = "translate(24.6vw,23vh)";
  document.getElementById("bb2a").style.rotate = "-25deg";
  document.getElementById("bb2a").style.transition = "2.5s";

  // document.getElementById("bb2").style.top = "23vh";
  // document.getElementById("bb2").style.left = "24.6vw";
    document.getElementById("bb3a").style.transform = "translate(100vw,0vh)";
  document.getElementById("bb3a").style.rotate = "-25deg";
  document.getElementById("bb3a").style.transition = "2.5s";

  // document.getElementById("bb3").style.top = "-57vh";
  // document.getElementById("bb3").style.left = "94.2vw";
  document.getElementById("bb1a").style.rotate = "48deg";
  document.getElementById("bb1a").style.transition = "2.5s";
  document.getElementById("bb1a").style.transform = "translate(-48vw,-50vh)";

  document.getElementById("bbt1a").style.display = "flex";
  document.getElementById("bbt2a").style.display = "none";
  document.getElementById("bbt3a").style.display = "none";
  // pre'

  document.getElementById("bt1a").style.display = "flex";
  document.getElementById("bt2a").style.display = "none";
  document.getElementById("bt3a").style.display = "none";


    document.getElementById("shosepage2").style.background = "linear-gradient(to bottom, #393939,rgb(203, 126, 126),rgb(241, 72, 72))";
  document.getElementById("shosepage2").style.transition = "1.5s";  
  
}


// ------------------------------------------------------------------------------------------------------------------------------------page 3
// ------------------------------------------------------------------------------------------------------------------------------------




//shose 1
//shose 1
function yshose1() {
  document.getElementById("bb").style.opacity = "1";
  document.getElementById("bb").style.transition = "0.1s";
  // document.getElementById("bb1").style.top = "-57.5vh";
  // document.getElementById("bb1").style.left = "-39.5vw";
   document.getElementById("bb1b").style.transform = "translate(-48vw,-50vh)";
  document.getElementById("bb1b").style.rotate = "48deg";
  document.getElementById("bb1b").style.transition = "2.5s";

  // document.getElementById("bb2").style.top = "23vh";
  // document.getElementById("bb2").style.left = "24.6vw";
    document.getElementById("bb2b").style.transform = "translate(24.6vw,23vh)";
  document.getElementById("bb2b").style.rotate = "-25deg";
  document.getElementById("bb2b").style.transition = "2.5s";

  // document.getElementById("bb3").style.top = "-57vh";
  // document.getElementById("bb3").style.left = "94.2vw";
  document.getElementById("bb3b").style.rotate = "-25deg";
  document.getElementById("bb3b").style.transition = "2.5s";
  document.getElementById("bb3b").style.transform = "translate(100vw,0vh)";

  document.getElementById("bt1b").style.display = "none";
  document.getElementById("bt2b").style.display = "flex";
  document.getElementById("bt3b").style.display = "none";

  document.getElementById("cb").style.opacity = "0";
  document.getElementById("cb").style.transition = "0.1s";

  //for add to fav hearts
  document.getElementById("yh1").style.display = "none";
  document.getElementById("yh2").style.display = "flex";
  document.getElementById("yh3").style.display = "none";

  //for add to fav cart
    document.getElementById("ycart1").style.display = "none";
    document.getElementById("ycart2").style.display = "flex";
    document.getElementById("ycart3").style.display = "none";

  // next btn
  document.getElementById("bbt1b").style.display = "flex";
  document.getElementById("bbt2b").style.display = "none";
  document.getElementById("bbt3b").style.display = "none";

  // document.getElementById("shosepage1").style.backgroundColor = "linear-gradient(to bottom, #393939,rgb(198, 162, 175),rgb(219, 150, 175))";
  document.getElementById("shosepage3").style.background = "linear-gradient(to bottom,#393939,rgb(171, 148, 153),#FFC0CB)";
  document.getElementById("shosepage3").style.transition = "1.5s";
}

function yshose2() {
  document.getElementById("cb").style.opacity = "1";
  document.getElementById("cb").style.transition = "0.1s";
  document.getElementById("ab").style.opacity = "0";
  document.getElementById("ab").style.transition = "0.1s";

  // document.getElementById("bb2").style.top = "-57.5vh";
  // document.getElementById("bb2").style.left = "-39.5vw";
  document.getElementById("bb2b").style.transform = "translate(-48vw,-50vh)";
  document.getElementById("bb2b").style.rotate = "48deg";
  document.getElementById("bb2b").style.transition = "2.5s";

  // document.getElementById("bb3").style.top = "23vh";
  // document.getElementById("bb3").style.left = "24.6vw";
   document.getElementById("bb3b").style.transform = "translate(24.6vw,23vh)";
  document.getElementById("bb3b").style.rotate = "-25deg";
  document.getElementById("bb3b").style.transition = "2.5s";

  // document.getElementById("bb1").style.top = "-57vh";
  // document.getElementById("bb1").style.left = "94.2vwvw";
    document.getElementById("bb1b").style.transform = "translate(100vw,0vh)";
  document.getElementById("bb1b").style.rotate = "-25deg";
  document.getElementById("bb1b").style.transition = "2.5s";

  document.getElementById("bt1b").style.display = "none";
  document.getElementById("bt2b").style.display = "none";
  document.getElementById("bt3b").style.display = "flex";

  document.getElementById("bb3b").style.opacity = "1";
  //for add to fav hearts
    document.getElementById("yh1").style.display = "none";
    document.getElementById("yh2").style.display = "none";
    document.getElementById("yh3").style.display = "flex";

    //for add to fav cart
    document.getElementById("ycart1").style.display = "none";
    document.getElementById("ycart2").style.display = "none";
    document.getElementById("ycart3").style.display = "flex";

  // next btn
  document.getElementById("bbt1b").style.display = "none";
  document.getElementById("bbt2b").style.display = "none";
  document.getElementById("bbt3b").style.display = "flex";

  document.getElementById("shosepage3").style.background = "linear-gradient(to bottom, #393939, #a5ab94,rgb(255, 240, 178))"
  document.getElementById("shosepage3").style.transition = "1.5s";
}

function yshose3() {
  document.getElementById("ab").style.opacity = "1";
  document.getElementById("ab").style.transition = "0.1s";
  document.getElementById("bb").style.opacity = "0";
  document.getElementById("bb").style.transition = "0.1s";

  // document.getElementById("bb3").style.top = "-57.5vh";
  // document.getElementById("bb3").style.left = "-39.5vw";
  document.getElementById("bb3b").style.transform = "translate(-48vw,-50vh)";
  document.getElementById("bb3b").style.rotate = "48deg";
  document.getElementById("bb3b").style.transition = "2.5s";

  // document.getElementById("bb1").style.top = "23vh";
  // document.getElementById("bb1").style.left = "24.6vw";
   document.getElementById("bb1b").style.transform = "translate(24.6vw,23vh)";
  document.getElementById("bb1b").style.rotate = "-25deg";
  document.getElementById("bb1b").style.transition = "2.5s";

  // document.getElementById("bb2").style.top = "-57vh";
  // document.getElementById("bb2").style.left = "94.2vwvw";
    document.getElementById("bb2b").style.transform = "translate(100vw,0vh)";
  document.getElementById("bb2b").style.rotate = "-25deg";
  document.getElementById("bb2b").style.transition = "2.5s";

  document.getElementById("bt1b").style.display = "flex";
  document.getElementById("bt2b").style.display = "none";
  document.getElementById("bt3b").style.display = "none";

  //for add to fav hearts
  document.getElementById("yh1").style.display = "flex";
  document.getElementById("yh2").style.display = "none";
  document.getElementById("yh3").style.display = "none";

  //for add to fav cart
    document.getElementById("ycart1").style.display = "flex";
    document.getElementById("ycart2").style.display = "none";
    document.getElementById("ycart3").style.display = "none";

  // next btn
  document.getElementById("bbt1b").style.display = "none";
  document.getElementById("bbt2b").style.display = "flex";
  document.getElementById("bbt3b").style.display = "none";
  document.getElementById("shosepage3").style.background = "linear-gradient(to bottom, #393939, #969696,#3a3a3a)";
  document.getElementById("shosepage3").style.transition = "1.5s";
}

// shose back







function yshoseb1() {
  document.getElementById("ab").style.opacity = "1";
  document.getElementById("ab").style.transition = "0.1s";
  document.getElementById("cb").style.opacity = "0";
  document.getElementById("cb").style.transition = "0.1s";

  // document.getElementById("bb1").style.top = "-57.5vh";
  // document.getElementById("bb1").style.left = "-39.5vw";
   document.getElementById("bb1b").style.transform = "translate(24.6vw,23vh)";
  document.getElementById("bb1b").style.rotate = "-25deg";
  document.getElementById("bb1b").style.transition = "2.5s";

  // document.getElementById("bb2").style.top = "23vh";
  // document.getElementById("bb2").style.left = "24.6vw";
    document.getElementById("bb2b").style.transform = "translate(100vw,0vh)";
  document.getElementById("bb2b").style.rotate = "-25deg";
  document.getElementById("bb2b").style.transition = "2.5s";

  // document.getElementById("bb3").style.top = "-57vh";
  // document.getElementById("bb3").style.left = "94.2vw";
  document.getElementById("bb3b").style.rotate = "48deg";
  document.getElementById("bb3b").style.transition = "2.5s";
  document.getElementById("bb3b").style.transform = "translate(-48vw,-50vh)";

  document.getElementById("bbt1b").style.display = "none";
  document.getElementById("bbt2b").style.display = "flex";
  document.getElementById("bbt3b").style.display = "none";

  document.getElementById("shosepage3").style.background = "linear-gradient(to bottom, #393939, #969696,#3a3a3a)";
  document.getElementById("shosepage3").style.transition = "1.5s";


  // pre
  document.getElementById("bt1b").style.display = "none";
  document.getElementById("bt2b").style.display = "none";
  document.getElementById("bt3b").style.display = "flex";

  
  
  

}

function yshoseb2() {
  document.getElementById("cb").style.opacity = "1";
  document.getElementById("cb").style.transition = "0.1s";
  document.getElementById("bb").style.opacity = "0";
  document.getElementById("bb").style.transition = "0.1s";

  // document.getElementById("bb2").style.top = "-57.5vh";
  // document.getElementById("bb2").style.left = "-39.5vw";
  document.getElementById("bb3b").style.transform = "translate(24.6vw,23vh)";
  document.getElementById("bb3b").style.rotate = "-25deg";
  document.getElementById("bb3b").style.transition = "2.5s";

  // document.getElementById("bb2").style.top = "23vh";
  // document.getElementById("bb2").style.left = "24.6vw";
    document.getElementById("bb1b").style.transform = "translate(100vw,0vh)";
  document.getElementById("bb1b").style.rotate = "-25deg";
  document.getElementById("bb1b").style.transition = "2.5s";

  // document.getElementById("bb3").style.top = "-57vh";
  // document.getElementById("bb3").style.left = "94.2vw";
  document.getElementById("bb2b").style.rotate = "48deg";
  document.getElementById("bb2b").style.transition = "2.5s";
  document.getElementById("bb2b").style.transform = "translate(-48vw,-50vh)";

  document.getElementById("bbt1b").style.display = "none";
  document.getElementById("bbt2b").style.display = "none";
  document.getElementById("bbt3b").style.display = "flex";

  document.getElementById("bb3b").style.opacity = "1";
// pre

document.getElementById("bt1b").style.display = "none";
  document.getElementById("bt2b").style.display = "flex";
  document.getElementById("bt3b").style.display = "none";
  
  document.getElementById("shosepage3").style.background = "linear-gradient(to bottom, #393939, #a5ab94,rgb(255, 240, 178))"
  document.getElementById("shosepage3").style.transition = "1.5s";

  
}

function yshoseb3() {
  document.getElementById("bb").style.opacity = "1";
  document.getElementById("bb").style.transition = "0.1s";
  document.getElementById("ab").style.opacity = "0";
  document.getElementById("ab").style.transition = "0.1s";

  // document.getElementById("bb3").style.top = "-57.5vh";
  // document.getElementById("bb3").style.left = "-39.5vw";
  document.getElementById("bb2b").style.transform = "translate(24.6vw,23vh)";
  document.getElementById("bb2b").style.rotate = "-25deg";
  document.getElementById("bb2b").style.transition = "2.5s";

  // document.getElementById("bb2").style.top = "23vh";
  // document.getElementById("bb2").style.left = "24.6vw";
    document.getElementById("bb3b").style.transform = "translate(100vw,0vh)";
  document.getElementById("bb3b").style.rotate = "-25deg";
  document.getElementById("bb3b").style.transition = "2.5s";

  // document.getElementById("bb3").style.top = "-57vh";
  // document.getElementById("bb3").style.left = "94.2vw";
  document.getElementById("bb1b").style.rotate = "48deg";
  document.getElementById("bb1b").style.transition = "2.5s";
  document.getElementById("bb1b").style.transform = "translate(-48vw,-50vh)";

  document.getElementById("bbt1b").style.display = "flex";
  document.getElementById("bbt2b").style.display = "none";
  document.getElementById("bbt3b").style.display = "none";
  // pre'

  document.getElementById("bt1b").style.display = "flex";
  document.getElementById("bt2b").style.display = "none";
  document.getElementById("bt3b").style.display = "none";


   document.getElementById("shosepage3").style.background = "linear-gradient(to bottom,#393939,rgb(171, 148, 153),#FFC0CB)";
  document.getElementById("shosepage3").style.transition = "1.5s";  
  
}

// ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------
// ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------
// ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------


//shose 1
function zshose1() {
  document.getElementById("bc").style.opacity = "1";
  document.getElementById("bc").style.transition = "0.1s";
  // document.getElementById("bb1").style.top = "-57.5vh";
  // document.getElementById("bb1").style.left = "-39.5vw";
   document.getElementById("bb1c").style.transform = "translate(-48vw,-50vh)";
  document.getElementById("bb1c").style.rotate = "48deg";
  document.getElementById("bb1c").style.transition = "2.5s";

  // document.getElementById("bb2").style.top = "23vh";
  // document.getElementById("bb2").style.left = "24.6vw";
    document.getElementById("bb2c").style.transform = "translate(24.6vw,23vh)";
  document.getElementById("bb2c").style.rotate = "-25deg";
  document.getElementById("bb2c").style.transition = "2.5s";

  // document.getElementById("bb3").style.top = "-57vh";
  // document.getElementById("bb3").style.left = "94.2vw";
  document.getElementById("bb3c").style.rotate = "-25deg";
  document.getElementById("bb3c").style.transition = "2.5s";
  document.getElementById("bb3c").style.transform = "translate(100vw,0vh)";

  document.getElementById("bt1c").style.display = "none";
  document.getElementById("bt2c").style.display = "flex";
  document.getElementById("bt3c").style.display = "none";

  document.getElementById("cc").style.opacity = "0";
  document.getElementById("cc").style.transition = "0.1s";

  //for add to fav hearts
  document.getElementById("zh1").style.display = "none";
  document.getElementById("zh2").style.display = "flex";
  document.getElementById("zh3").style.display = "none";

  //for add to fav cart
    document.getElementById("zcart1").style.display = "none";
    document.getElementById("zcart2").style.display = "flex";
    document.getElementById("zcart3").style.display = "none";

  // next btn
  document.getElementById("bbt1c").style.display = "flex";
  document.getElementById("bbt2c").style.display = "none";
  document.getElementById("bbt3c").style.display = "none";

  // document.getElementById("shosepage1").style.backgroundColor = "linear-gradient(to bottom, #393939,rgb(198, 162, 175),rgb(219, 150, 175))";
  document.getElementById("shosepage4").style.background = "linear-gradient(to bottom,#393939,rgb(197, 100, 100),rgb(167, 64, 64))";
  document.getElementById("shosepage4").style.transition = "1.5s";
}

function zshose2() {
  document.getElementById("cc").style.opacity = "1";
  document.getElementById("cc").style.transition = "0.1s";
  document.getElementById("ac").style.opacity = "0";
  document.getElementById("ac").style.transition = "0.1s";

  // document.getElementById("bb2").style.top = "-57.5vh";
  // document.getElementById("bb2").style.left = "-39.5vw";
  document.getElementById("bb2c").style.transform = "translate(-48vw,-50vh)";
  document.getElementById("bb2c").style.rotate = "48deg";
  document.getElementById("bb2c").style.transition = "2.5s";

  // document.getElementById("bb3").style.top = "23vh";
  // document.getElementById("bb3").style.left = "24.6vw";
   document.getElementById("bb3c").style.transform = "translate(24.6vw,23vh)";
  document.getElementById("bb3c").style.rotate = "-25deg";
  document.getElementById("bb3c").style.transition = "2.5s";

  // document.getElementById("bb1").style.top = "-57vh";
  // document.getElementById("bb1").style.left = "94.2vwvw";
    document.getElementById("bb1c").style.transform = "translate(100vw,0vh)";
  document.getElementById("bb1c").style.rotate = "-25deg";
  document.getElementById("bb1c").style.transition = "2.5s";

  document.getElementById("bt1c").style.display = "none";
  document.getElementById("bt2c").style.display = "none";
  document.getElementById("bt3c").style.display = "flex";

  document.getElementById("bb3c").style.opacity = "1";

  //for add to fav hearts
    document.getElementById("zh1").style.display = "none";
    document.getElementById("zh2").style.display = "none";
    document.getElementById("zh3").style.display = "flex";

    //for add to fav cart
    document.getElementById("ycart1").style.display = "none";
    document.getElementById("ycart2").style.display = "none";
    document.getElementById("ycart3").style.display = "flex";

  // next btn
  document.getElementById("bbt1c").style.display = "none";
  document.getElementById("bbt2c").style.display = "none";
  document.getElementById("bbt3c").style.display = "flex";

  document.getElementById("shosepage4").style.background = "linear-gradient(to bottom,rgb(119, 100, 100),rgb(227, 185, 185),rgb(243, 116, 116))";
  document.getElementById("shosepage4").style.transition = "1.5s";
}

function zshose3() {
  document.getElementById("ac").style.opacity = "1";
  document.getElementById("ac").style.transition = "0.1s";
  document.getElementById("bc").style.opacity = "0";
  document.getElementById("bc").style.transition = "0.1s";

  // document.getElementById("bb3").style.top = "-57.5vh";
  // document.getElementById("bb3").style.left = "-39.5vw";
  document.getElementById("bb3c").style.transform = "translate(-48vw,-50vh)";
  document.getElementById("bb3c").style.rotate = "48deg";
  document.getElementById("bb3c").style.transition = "2.5s";

  // document.getElementById("bb1").style.top = "23vh";
  // document.getElementById("bb1").style.left = "24.6vw";
   document.getElementById("bb1c").style.transform = "translate(24.6vw,23vh)";
  document.getElementById("bb1c").style.rotate = "-25deg";
  document.getElementById("bb1c").style.transition = "2.5s";

  // document.getElementById("bb2").style.top = "-57vh";
  // document.getElementById("bb2").style.left = "94.2vwvw";
    document.getElementById("bb2c").style.transform = "translate(100vw,0vh)";
  document.getElementById("bb2c").style.rotate = "-25deg";
  document.getElementById("bb2c").style.transition = "2.5s";

  document.getElementById("bt1c").style.display = "flex";
  document.getElementById("bt2c").style.display = "none";
  document.getElementById("bt3c").style.display = "none";

  //for add to fav hearts
  document.getElementById("zh1").style.display = "flex";
  document.getElementById("zh2").style.display = "none";
  document.getElementById("zh3").style.display = "none";

  //for add to fav cart
    document.getElementById("zcart1").style.display = "flex";
    document.getElementById("zcart2").style.display = "none";
    document.getElementById("zcart3").style.display = "none";

  // next btn
  document.getElementById("bbt1c").style.display = "none";
  document.getElementById("bbt2c").style.display = "flex";
  document.getElementById("bbt3c").style.display = "none";
  document.getElementById("shosepage4").style.background = "linear-gradient(to bottom, #393939,rgb(168, 154, 159),rgb(255, 157, 165))";
  document.getElementById("shosepage4").style.transition = "1.5s";
}


// shose back




function zshoseb1() {
  document.getElementById("ac").style.opacity = "1";
  document.getElementById("ac").style.transition = "0.1s";
  document.getElementById("cc").style.opacity = "0";
  document.getElementById("cc").style.transition = "0.1s";

  // document.getElementById("bb1").style.top = "-57.5vh";
  // document.getElementById("bb1").style.left = "-39.5vw";
   document.getElementById("bb1c").style.transform = "translate(24.6vw,23vh)";
  document.getElementById("bb1c").style.rotate = "-25deg";
  document.getElementById("bb1c").style.transition = "2.5s";

  // document.getElementById("bb2").style.top = "23vh";
  // document.getElementById("bb2").style.left = "24.6vw";
    document.getElementById("bb2c").style.transform = "translate(100vw,0vh)";
  document.getElementById("bb2c").style.rotate = "-25deg";
  document.getElementById("bb2c").style.transition = "2.5s";

  // document.getElementById("bb3").style.top = "-57vh";
  // document.getElementById("bb3").style.left = "94.2vw";
  document.getElementById("bb3c").style.rotate = "48deg";
  document.getElementById("bb3c").style.transition = "2.5s";
  document.getElementById("bb3c").style.transform = "translate(-48vw,-50vh)";

  document.getElementById("bbt1c").style.display = "none";
  document.getElementById("bbt2c").style.display = "flex";
  document.getElementById("bbt3c").style.display = "none";

  document.getElementById("shosepage4").style.background = "linear-gradient(to bottom, #393939,rgb(168, 154, 159),rgb(255, 157, 165))";
  document.getElementById("shosepage4").style.transition = "1.5s";


  // pre
  document.getElementById("bt1c").style.display = "none";
  document.getElementById("bt2c").style.display = "none";
  document.getElementById("bt3c").style.display = "flex";

  
  
  

}

function zshoseb2() {
  document.getElementById("cc").style.opacity = "1";
  document.getElementById("cc").style.transition = "0.1s";
  document.getElementById("bc").style.opacity = "0";
  document.getElementById("bc").style.transition = "0.1s";

  // document.getElementById("bb2").style.top = "-57.5vh";
  // document.getElementById("bb2").style.left = "-39.5vw";
  document.getElementById("bb3c").style.transform = "translate(24.6vw,23vh)";
  document.getElementById("bb3c").style.rotate = "-25deg";
  document.getElementById("bb3c").style.transition = "2.5s";

  // document.getElementById("bb2").style.top = "23vh";
  // document.getElementById("bb2").style.left = "24.6vw";
    document.getElementById("bb1c").style.transform = "translate(100vw,0vh)";
  document.getElementById("bb1c").style.rotate = "-25deg";
  document.getElementById("bb1c").style.transition = "2.5s";

  // document.getElementById("bb3").style.top = "-57vh";
  // document.getElementById("bb3").style.left = "94.2vw";
  document.getElementById("bb2c").style.rotate = "48deg";
  document.getElementById("bb2c").style.transition = "2.5s";
  document.getElementById("bb2c").style.transform = "translate(-48vw,-50vh)";

  document.getElementById("bbt1c").style.display = "none";
  document.getElementById("bbt2c").style.display = "none";
  document.getElementById("bbt3c").style.display = "flex";

  document.getElementById("bb3c").style.opacity = "1";
// pre

document.getElementById("bt1c").style.display = "none";
  document.getElementById("bt2c").style.display = "flex";
  document.getElementById("bt3c").style.display = "none";
  
  document.getElementById("shosepage4").style.background = "linear-gradient(to bottom,rgb(119, 100, 100),rgb(227, 185, 185),rgb(243, 116, 116))";
  document.getElementById("shosepage4").style.transition = "1.5s";

  
}

function zshoseb3() {
  document.getElementById("bc").style.opacity = "1";
  document.getElementById("bc").style.transition = "0.1s";
  document.getElementById("ac").style.opacity = "0";
  document.getElementById("ac").style.transition = "0.1s";

  // document.getElementById("bb3").style.top = "-57.5vh";
  // document.getElementById("bb3").style.left = "-39.5vw";
  document.getElementById("bb2c").style.transform = "translate(24.6vw,23vh)";
  document.getElementById("bb2c").style.rotate = "-25deg";
  document.getElementById("bb2c").style.transition = "2.5s";

  // document.getElementById("bb2").style.top = "23vh";
  // document.getElementById("bb2").style.left = "24.6vw";
    document.getElementById("bb3c").style.transform = "translate(100vw,0vh)";
  document.getElementById("bb3c").style.rotate = "-25deg";
  document.getElementById("bb3c").style.transition = "2.5s";

  // document.getElementById("bb3").style.top = "-57vh";
  // document.getElementById("bb3").style.left = "94.2vw";
  document.getElementById("bb1c").style.rotate = "48deg";
  document.getElementById("bb1c").style.transition = "2.5s";
  document.getElementById("bb1c").style.transform = "translate(-48vw,-50vh)";

  document.getElementById("bbt1c").style.display = "flex";
  document.getElementById("bbt2c").style.display = "none";
  document.getElementById("bbt3c").style.display = "none";
  // pre'

  document.getElementById("bt1c").style.display = "flex";
  document.getElementById("bt2c").style.display = "none";
  document.getElementById("bt3c").style.display = "none";


   document.getElementById("shosepage4").style.background = "linear-gradient(to bottom,#393939,rgb(197, 100, 100),rgb(167, 64, 64))";
  document.getElementById("shosepage4").style.transition = "1.5s";  
  
}





//------------------------------------------------------------------------------------------------------------------------------------------------------------------
// fav button


function favon(){
  document.getElementById("fav").style.display = "grid";
  document.getElementById("favoritemenu").style.display = "flex";
  document.getElementById("afterclickscreen").style.filter = "blur(4px)";
    document.getElementById("shoppage").style.filter = "blur(4px)";
      document.getElementById("shosepage1").style.filter = "blur(4px)";
        document.getElementById("shosepage2").style.filter = "blur(4px)";
          document.getElementById("shosepage3").style.filter = "blur(4px)";
            document.getElementById("shosepage4").style.filter = "blur(4px)";
}

function favoff(){
  document.getElementById("fav").style.display = "none";
  document.getElementById("favoritemenu").style.display = "none";
  document.getElementById("afterclickscreen").style.filter = "blur(0px)";
    document.getElementById("shoppage").style.filter = "blur(0px)";
      document.getElementById("shosepage1").style.filter = "blur(0px)";
        document.getElementById("shosepage2").style.filter = "blur(0px)";
          document.getElementById("shosepage3").style.filter = "blur(0px)";
            document.getElementById("shosepage4").style.filter = "blur(0px)";
}

//addremove fav
// let q1=document.querySelector(".q1");

// function addremove(){
//   q1.classList.toggle("hide");
// }
                                                                               //  for remove fav
function removee1(){
document.getElementById("q1").style.display = "none";
document.getElementById("h1").style.color = "white";
document.getElementById("h1").style.transition = "0.8";
}
function removee2(){
document.getElementById("q2").style.display = "none";
document.getElementById("h2").style.color = "white";
document.getElementById("h2").style.transition = "0.8";
}
function removee3(){
document.getElementById("q3").style.display = "none";
document.getElementById("h3").style.color = "white";
document.getElementById("h3").style.transition = "0.8";
}
function removee4(){
document.getElementById("q4").style.display = "none";
document.getElementById("xh1").style.color = "white";
document.getElementById("xh1").style.transition = "0.8";
}
function removee5(){
document.getElementById("q5").style.display = "none";
document.getElementById("xh2").style.color = "white";
document.getElementById("xh2").style.transition = "0.8";
}
function removee6(){
document.getElementById("q6").style.display = "none";
document.getElementById("xh3").style.color = "white";
document.getElementById("xh3").style.transition = "0.8";
}
function removee7(){
document.getElementById("q7").style.display = "none";
document.getElementById("yh1").style.color = "white";
document.getElementById("yh1").style.transition = "0.8";
}
function removee8(){
document.getElementById("q8").style.display = "none";
document.getElementById("yh2").style.color = "white";
document.getElementById("yh2").style.transition = "0.8";
}
function removee9(){
document.getElementById("q9").style.display = "none";
document.getElementById("yh3").style.color = "white";
document.getElementById("yh3").style.transition = "0.8";
}
function removee10(){
document.getElementById("q10").style.display = "none";
document.getElementById("zh1").style.color = "white";
document.getElementById("zh1").style.transition = "0.8";
}
function removee11(){
document.getElementById("q11").style.display = "none";
document.getElementById("zh2").style.color = "white";
document.getElementById("zh2").style.transition = "0.8";
}
function removee12(){
document.getElementById("q12").style.display = "none";
document.getElementById("zh3").style.color = "white";
document.getElementById("zh3").style.transition = "0.8";
}
// let h1 = document.querySelector("#h1");
// function opp(){
//   h1.classList("o1");
// }

                                                                               //  for add to fav
function add1(){
document.getElementById("q1").style.display = "flex";
document.getElementById("h1").style.color = "red";
document.getElementById("h1").style.transition = "0.8";
}
function add2(){
document.getElementById("q2").style.display = "flex";
document.getElementById("h2").style.color = "red";
document.getElementById("h2").style.transition = "0.8";
}
function add3(){
document.getElementById("q3").style.display = "flex";
document.getElementById("h3").style.color = "red";
document.getElementById("h3").style.transition = "0.8";
}
function add4(){
document.getElementById("q4").style.display = "flex";
document.getElementById("xh1").style.color = "red";
document.getElementById("xh1").style.transition = "0.8";
}
function add5(){
document.getElementById("q5").style.display = "flex";
document.getElementById("xh2").style.color = "red";
document.getElementById("xh2").style.transition = "0.8";
}
function add6(){
document.getElementById("q6").style.display = "flex";
document.getElementById("xh3").style.color = "red";
document.getElementById("xh3").style.transition = "0.8";
}
function add7(){
document.getElementById("q7").style.display = "flex";
document.getElementById("yh1").style.color = "red";
document.getElementById("yh1").style.transition = "0.8";
}
function add8(){
document.getElementById("q8").style.display = "flex";
document.getElementById("yh2").style.color = "red";
document.getElementById("yh2").style.transition = "0.8";
}
function add9(){
document.getElementById("q9").style.display = "flex";
document.getElementById("yh3").style.color = "red";
document.getElementById("yh3").style.transition = "0.8";
}
function add10(){
document.getElementById("q10").style.display = "flex";
document.getElementById("zh1").style.color = "red";
document.getElementById("zh1").style.transition = "0.8";
}
function add11(){
document.getElementById("q11").style.display = "flex";
document.getElementById("zh2").style.color = "red";
document.getElementById("zh2").style.transition = "0.8";
}
function add12(){
document.getElementById("q12").style.display = "flex";
document.getElementById("zh3").style.color = "red";
document.getElementById("zh3").style.transition = "0.8";
}



// ----------------------------------------------------------------------add pages function

function onhome(){
          document.getElementById("homecontroler1").style.height = "auto";
          document.getElementById("homecontroler1").style.width = "100vw";
          document.getElementById("homecontroler1").style.overflow = "none";

          document.getElementById("shopcontroler2").style.height = "0px";
          document.getElementById("shopcontroler2").style.width = "0px";
          document.getElementById("shopcontroler2").style.overflow = "hidden";

          document.getElementById("shose1controler3").style.height = "0px";
          document.getElementById("shose1controler3").style.width = "0px";
          document.getElementById("shose1controler3").style.overflow = "hidden";

          document.getElementById("shose2controler3").style.height = "0px";
          document.getElementById("shose2controler3").style.width = "0px";
          document.getElementById("shose2controler3").style.overflow = "hidden";

          document.getElementById("shose3controler3").style.height = "0px";
          document.getElementById("shose3controler3").style.width = "0px";
          document.getElementById("shose3controler3").style.overflow = "hidden";

          document.getElementById("shose4controler3").style.height = "0px";
          document.getElementById("shose4controler3").style.width = "0px";
          document.getElementById("shose4controler3").style.overflow = "hidden";

          document.getElementById("header1").style.display = "flex";
          document.getElementById("header2").style.display = "none";
          document.getElementById("header3").style.display = "none";
          document.getElementById("header4").style.display = "none";
          document.getElementById("header5").style.display = "none";
          document.getElementById("header6").style.display = "none";

}

function onshop(){
          document.getElementById("homecontroler1").style.height = "0px";
          document.getElementById("homecontroler1").style.width = "0px";
          document.getElementById("homecontroler1").style.overflow = "hidden";

          document.getElementById("shopcontroler2").style.height = "auto";
          document.getElementById("shopcontroler2").style.width = "100vw";
          document.getElementById("shopcontroler2").style.overflow = "none";

          document.getElementById("shose1controler3").style.height = "0px";
          document.getElementById("shose1controler3").style.width = "0px";
          document.getElementById("shose1controler3").style.overflow = "hidden";

          document.getElementById("shose2controler3").style.height = "0px";
          document.getElementById("shose2controler3").style.width = "0px";
          document.getElementById("shose2controler3").style.overflow = "hidden";

          document.getElementById("shose3controler3").style.height = "0px";
          document.getElementById("shose3controler3").style.width = "0px";
          document.getElementById("shose3controler3").style.overflow = "hidden";

          document.getElementById("shose4controler3").style.height = "0px";
          document.getElementById("shose4controler3").style.width = "0px";
          document.getElementById("shose4controler3").style.overflow = "hidden";

          // document.getElementById("header1").style.display = "none";
          // document.getElementById("header2").style.display = "flex";
          // document.getElementById("header3").style.display = "none";
          // document.getElementById("header4").style.display = "none";
          // document.getElementById("header5").style.display = "none";
          // document.getElementById("header6").style.display = "none";

          document.getElementById("fav").style.display = "none";
          document.getElementById("favoritemenu").style.display = "none";
           document.getElementById("afterclickscreen").style.filter = "blur(0px)";
            document.getElementById("shoppage").style.filter = "blur(0px)";
             document.getElementById("shosepage1").style.filter = "blur(0px)";
               document.getElementById("shosepage2").style.filter = "blur(0px)";
                 document.getElementById("shosepage3").style.filter = "blur(0px)";
                  document.getElementById("shosepage4").style.filter = "blur(0px)";
}

function onshoes1(){
          document.getElementById("homecontroler1").style.height = "0px";
          document.getElementById("homecontroler1").style.width = "0px";
          document.getElementById("homecontroler1").style.overflow = "hidden";

          document.getElementById("shopcontroler2").style.height = "0px";
          document.getElementById("shopcontroler2").style.width = "0px";
          document.getElementById("shopcontroler2").style.overflow = "hidden";

          document.getElementById("shose1controler3").style.height = "auto";
          document.getElementById("shose1controler3").style.width = "100vw";
          document.getElementById("shose1controler3").style.overflow = "none";

          document.getElementById("shose2controler3").style.height = "0px";
          document.getElementById("shose2controler3").style.width = "0px";
          document.getElementById("shose2controler3").style.overflow = "hidden";

          document.getElementById("shose3controler3").style.height = "0px";
          document.getElementById("shose3controler3").style.width = "0px";
          document.getElementById("shose3controler3").style.overflow = "hidden";

          document.getElementById("shose4controler3").style.height = "0px";
          document.getElementById("shose4controler3").style.width = "0px";
          document.getElementById("shose4controler3").style.overflow = "hidden";

          document.getElementById("header1").style.display = "none";
          document.getElementById("header2").style.display = "none";
          document.getElementById("header3").style.display = "flex";
          document.getElementById("header4").style.display = "none";
          document.getElementById("header5").style.display = "none";
          document.getElementById("header6").style.display = "none";  
}

function onshoes2(){
          document.getElementById("homecontroler1").style.height = "0px";
          document.getElementById("homecontroler1").style.width = "0px";
          document.getElementById("homecontroler1").style.overflow = "hidden";

          document.getElementById("shopcontroler2").style.height = "0px";
          document.getElementById("shopcontroler2").style.width = "0px";
          document.getElementById("shopcontroler2").style.overflow = "hidden";

          document.getElementById("shose1controler3").style.height = "0px";
          document.getElementById("shose1controler3").style.width = "0px";
          document.getElementById("shose1controler3").style.overflow = "hidden";

          document.getElementById("shose2controler3").style.height = "auto";
          document.getElementById("shose2controler3").style.width = "100vw";
          document.getElementById("shose2controler3").style.overflow = "none";

          document.getElementById("shose3controler3").style.height = "0px";
          document.getElementById("shose3controler3").style.width = "0px";
          document.getElementById("shose3controler3").style.overflow = "hidden";

          document.getElementById("shose4controler3").style.height = "0px";
          document.getElementById("shose4controler3").style.width = "0px";
          document.getElementById("shose4controler3").style.overflow = "hidden";

          document.getElementById("header1").style.display = "none";
          document.getElementById("header2").style.display = "none";
          document.getElementById("header3").style.display = "none";
          document.getElementById("header4").style.display = "flex";
          document.getElementById("header5").style.display = "none";
          document.getElementById("header6").style.display = "none";  
}

function onshoes3(){
          document.getElementById("homecontroler1").style.height = "0px";
          document.getElementById("homecontroler1").style.width = "0px";
          document.getElementById("homecontroler1").style.overflow = "hidden";

          document.getElementById("shopcontroler2").style.height = "0px";
          document.getElementById("shopcontroler2").style.width = "0px";
          document.getElementById("shopcontroler2").style.overflow = "hidden";

          document.getElementById("shose1controler3").style.height = "0px";
          document.getElementById("shose1controler3").style.width = "0px";
          document.getElementById("shose1controler3").style.overflow = "hidden";

          document.getElementById("shose2controler3").style.height = "0px";
          document.getElementById("shose2controler3").style.width = "0px";
          document.getElementById("shose2controler3").style.overflow = "hidden";

          document.getElementById("shose3controler3").style.height = "auto";
          document.getElementById("shose3controler3").style.width = "100vw";
          document.getElementById("shose3controler3").style.overflow = "none";

          document.getElementById("shose4controler3").style.height = "0px";
          document.getElementById("shose4controler3").style.width = "0px";
          document.getElementById("shose4controler3").style.overflow = "hidden";

          document.getElementById("header1").style.display = "none";
          document.getElementById("header2").style.display = "none";
          document.getElementById("header3").style.display = "none";
          document.getElementById("header4").style.display = "none";
          document.getElementById("header5").style.display = "flex";
          document.getElementById("header6").style.display = "none";  
}

function onshoes4(){
          document.getElementById("homecontroler1").style.height = "0px";
          document.getElementById("homecontroler1").style.width = "0px";
          document.getElementById("homecontroler1").style.overflow = "hidden";

          document.getElementById("shopcontroler2").style.height = "0px";
          document.getElementById("shopcontroler2").style.width = "0px";
          document.getElementById("shopcontroler2").style.overflow = "hidden";

          document.getElementById("shose1controler3").style.height = "0px";
          document.getElementById("shose1controler3").style.width = "0px";
          document.getElementById("shose1controler3").style.overflow = "hidden";

          document.getElementById("shose2controler3").style.height = "0px";
          document.getElementById("shose2controler3").style.width = "0px";
          document.getElementById("shose2controler3").style.overflow = "hidden";

          document.getElementById("shose3controler3").style.height = "0px";
          document.getElementById("shose3controler3").style.width = "0px";
          document.getElementById("shose3controler3").style.overflow = "hidden";

          document.getElementById("shose4controler3").style.height = "auto";
          document.getElementById("shose4controler3").style.width = "100vw";
          document.getElementById("shose4controler3").style.overflow = "none";

          document.getElementById("header1").style.display = "none";
          document.getElementById("header2").style.display = "none";
          document.getElementById("header3").style.display = "none";
          document.getElementById("header4").style.display = "none";
          document.getElementById("header5").style.display = "none";
          document.getElementById("header6").style.display = "flex";  
}

// -----------------------------------------------------------------------------------------buy shosessssssssssssssssssssssssssssssssssssssssssssssssssssssss
// -----------------------------------------------------------------------------------------buy shosessssssssssssssssssssssssssssssssssssssssssssssssssssssss
// -----------------------------------------------------------------------------------------buy shosessssssssssssssssssssssssssssssssssssssssssssssssssssssss
// -----------------------------------------------------------------------------------------buy shosessssssssssssssssssssssssssssssssssssssssssssssssssssssss
function buysh1(){
  document.getElementById("shosebuy1").style.display = "flex";
  document.getElementById("shosebuy2").style.display = "none";
  document.getElementById("shosebuy3").style.display = "none";
  document.getElementById("shosebuy4").style.display = "none";
  document.getElementById("shosebuy5").style.display = "none";
  document.getElementById("shosebuy6").style.display = "none";
  document.getElementById("shosebuy7").style.display = "none";
  document.getElementById("shosebuy8").style.display = "none";
  document.getElementById("shosebuy9").style.display = "none";
  document.getElementById("shosebuy10").style.display = "none";
  document.getElementById("shosebuy11").style.display = "none";
  document.getElementById("shosebuy12").style.display = "none";
}

function buysh2(){
  document.getElementById("shosebuy1").style.display = "none";
  document.getElementById("shosebuy2").style.display = "flex";
  document.getElementById("shosebuy3").style.display = "none";
  document.getElementById("shosebuy4").style.display = "none";
  document.getElementById("shosebuy5").style.display = "none";
  document.getElementById("shosebuy6").style.display = "none";
  document.getElementById("shosebuy7").style.display = "none";
  document.getElementById("shosebuy8").style.display = "none";
  document.getElementById("shosebuy9").style.display = "none";
  document.getElementById("shosebuy10").style.display = "none";
  document.getElementById("shosebuy11").style.display = "none";
  document.getElementById("shosebuy12").style.display = "none";
}

function buysh3(){
  document.getElementById("shosebuy1").style.display = "none";
  document.getElementById("shosebuy2").style.display = "none";
  document.getElementById("shosebuy3").style.display = "flex";
  document.getElementById("shosebuy4").style.display = "none";
  document.getElementById("shosebuy5").style.display = "none";
  document.getElementById("shosebuy6").style.display = "none";
  document.getElementById("shosebuy7").style.display = "none";
  document.getElementById("shosebuy8").style.display = "none";
  document.getElementById("shosebuy9").style.display = "none";
  document.getElementById("shosebuy10").style.display = "none";
  document.getElementById("shosebuy11").style.display = "none";
  document.getElementById("shosebuy12").style.display = "none";
}

function buysh4(){
  document.getElementById("shosebuy1").style.display = "none";
  document.getElementById("shosebuy2").style.display = "none";
  document.getElementById("shosebuy3").style.display = "none";
  document.getElementById("shosebuy4").style.display = "flex";
  document.getElementById("shosebuy5").style.display = "none";
  document.getElementById("shosebuy6").style.display = "none";
  document.getElementById("shosebuy7").style.display = "none";
  document.getElementById("shosebuy8").style.display = "none";
  document.getElementById("shosebuy9").style.display = "none";
  document.getElementById("shosebuy10").style.display = "none";
  document.getElementById("shosebuy11").style.display = "none";
  document.getElementById("shosebuy12").style.display = "none";
}

function buysh5(){
  document.getElementById("shosebuy1").style.display = "none";
  document.getElementById("shosebuy2").style.display = "none";
  document.getElementById("shosebuy3").style.display = "none";
  document.getElementById("shosebuy4").style.display = "none";
  document.getElementById("shosebuy5").style.display = "flex";
  document.getElementById("shosebuy6").style.display = "none";
  document.getElementById("shosebuy7").style.display = "none";
  document.getElementById("shosebuy8").style.display = "none";
  document.getElementById("shosebuy9").style.display = "none";
  document.getElementById("shosebuy10").style.display = "none";
  document.getElementById("shosebuy11").style.display = "none";
  document.getElementById("shosebuy12").style.display = "none";
}

function buysh6(){
  document.getElementById("shosebuy1").style.display = "none";
  document.getElementById("shosebuy2").style.display = "none";
  document.getElementById("shosebuy3").style.display = "none";
  document.getElementById("shosebuy4").style.display = "none";
  document.getElementById("shosebuy5").style.display = "none";
  document.getElementById("shosebuy6").style.display = "flex";
  document.getElementById("shosebuy7").style.display = "none";
  document.getElementById("shosebuy8").style.display = "none";
  document.getElementById("shosebuy9").style.display = "none";
  document.getElementById("shosebuy10").style.display = "none";
  document.getElementById("shosebuy11").style.display = "none";
  document.getElementById("shosebuy12").style.display = "none";
}

function buysh7(){
  document.getElementById("shosebuy1").style.display = "none";
  document.getElementById("shosebuy2").style.display = "none";
  document.getElementById("shosebuy3").style.display = "none";
  document.getElementById("shosebuy4").style.display = "none";
  document.getElementById("shosebuy5").style.display = "none";
  document.getElementById("shosebuy6").style.display = "none";
  document.getElementById("shosebuy7").style.display = "flex";
  document.getElementById("shosebuy8").style.display = "none";
  document.getElementById("shosebuy9").style.display = "none";
  document.getElementById("shosebuy10").style.display = "none";
  document.getElementById("shosebuy11").style.display = "none";
  document.getElementById("shosebuy12").style.display = "none";
}

function buysh8(){
  document.getElementById("shosebuy1").style.display = "none";
  document.getElementById("shosebuy2").style.display = "none";
  document.getElementById("shosebuy3").style.display = "none";
  document.getElementById("shosebuy4").style.display = "none";
  document.getElementById("shosebuy5").style.display = "none";
  document.getElementById("shosebuy6").style.display = "none";
  document.getElementById("shosebuy7").style.display = "none";
  document.getElementById("shosebuy8").style.display = "flex";
  document.getElementById("shosebuy9").style.display = "none";
  document.getElementById("shosebuy10").style.display = "none";
  document.getElementById("shosebuy11").style.display = "none";
  document.getElementById("shosebuy12").style.display = "none";
}

function buysh9(){
  document.getElementById("shosebuy1").style.display = "none";
  document.getElementById("shosebuy2").style.display = "none";
  document.getElementById("shosebuy3").style.display = "none";
  document.getElementById("shosebuy4").style.display = "none";
  document.getElementById("shosebuy5").style.display = "none";
  document.getElementById("shosebuy6").style.display = "none";
  document.getElementById("shosebuy7").style.display = "none";
  document.getElementById("shosebuy8").style.display = "none";
  document.getElementById("shosebuy9").style.display = "flex";
  document.getElementById("shosebuy10").style.display = "none";
  document.getElementById("shosebuy11").style.display = "none";
  document.getElementById("shosebuy12").style.display = "none";
}

function buysh10(){
  document.getElementById("shosebuy1").style.display = "none";
  document.getElementById("shosebuy2").style.display = "none";
  document.getElementById("shosebuy3").style.display = "none";
  document.getElementById("shosebuy4").style.display = "none";
  document.getElementById("shosebuy5").style.display = "none";
  document.getElementById("shosebuy6").style.display = "none";
  document.getElementById("shosebuy7").style.display = "none";
  document.getElementById("shosebuy8").style.display = "none";
  document.getElementById("shosebuy9").style.display = "none";
  document.getElementById("shosebuy10").style.display = "flex";
  document.getElementById("shosebuy11").style.display = "none";
  document.getElementById("shosebuy12").style.display = "none";
}

function buysh11(){
  document.getElementById("shosebuy1").style.display = "none";
  document.getElementById("shosebuy2").style.display = "none";
  document.getElementById("shosebuy3").style.display = "none";
  document.getElementById("shosebuy4").style.display = "none";
  document.getElementById("shosebuy5").style.display = "none";
  document.getElementById("shosebuy6").style.display = "none";
  document.getElementById("shosebuy7").style.display = "none";
  document.getElementById("shosebuy8").style.display = "none";
  document.getElementById("shosebuy9").style.display = "none";
  document.getElementById("shosebuy10").style.display = "none";
  document.getElementById("shosebuy11").style.display = "flex";
  document.getElementById("shosebuy12").style.display = "none";
}

function buysh12(){
  document.getElementById("shosebuy1").style.display = "none";
  document.getElementById("shosebuy2").style.display = "none";
  document.getElementById("shosebuy3").style.display = "none";
  document.getElementById("shosebuy4").style.display = "none";
  document.getElementById("shosebuy5").style.display = "none";
  document.getElementById("shosebuy6").style.display = "none";
  document.getElementById("shosebuy7").style.display = "none";
  document.getElementById("shosebuy8").style.display = "none";
  document.getElementById("shosebuy9").style.display = "none";
  document.getElementById("shosebuy10").style.display = "none";
  document.getElementById("shosebuy11").style.display = "none";
  document.getElementById("shosebuy12").style.display = "flex";
}


// ----------------------------------------------------------------------------------------------------------increase count

function pluse1(){


  document.getElementById("prize1").style.display = "flex";
  document.getElementById("prize2").style.display = "none";
  document.getElementById("prize3").style.display = "none";
  document.getElementById("prize4").style.display = "none";
  document.getElementById("prize5").style.display = "none";

  document.getElementById("totalprize1").style.display = "flex";
  document.getElementById("totalprize2").style.display = "none";
  document.getElementById("totalprize3").style.display = "none";
  document.getElementById("totalprize4").style.display = "none";
  document.getElementById("totalprize5").style.display = "none";

  document.getElementById("pl1").style.display = "flex";
  document.getElementById("pl2").style.display = "none";
  document.getElementById("pl3").style.display = "none";
  document.getElementById("pl4").style.display = "none";
  document.getElementById("pl5").style.display = "none";
  

  

}
function pluse2(){


  document.getElementById("prize1").style.display = "none";
  document.getElementById("prize2").style.display = "flex";
  document.getElementById("prize3").style.display = "none";
  document.getElementById("prize4").style.display = "none";
  document.getElementById("prize5").style.display = "none";

  document.getElementById("totalprize1").style.display = "none";
  document.getElementById("totalprize2").style.display = "flex";
  document.getElementById("totalprize3").style.display = "none";
  document.getElementById("totalprize4").style.display = "none";
  document.getElementById("totalprize5").style.display = "none";

  document.getElementById("pl1").style.display = "none";
  document.getElementById("pl2").style.display = "flex";
  document.getElementById("pl3").style.display = "none";
  document.getElementById("pl4").style.display = "none";
  document.getElementById("pl5").style.display = "none";

  

}

function pluse3(){
  // document.getElementById("minus1").style.display = "none";
  // document.getElementById("minus2").style.display = "none";
  // document.getElementById("minus3").style.display = "none";
  // document.getElementById("minus4").style.display = "none";
  // document.getElementById("minus5").style.display = "none";

  document.getElementById("prize1").style.display = "none";
  document.getElementById("prize2").style.display = "none";
  document.getElementById("prize3").style.display = "flex";
  document.getElementById("prize4").style.display = "none";
  document.getElementById("prize5").style.display = "none";

  document.getElementById("totalprize1").style.display = "none";
  document.getElementById("totalprize2").style.display = "none";
  document.getElementById("totalprize3").style.display = "flex";
  document.getElementById("totalprize4").style.display = "none";
  document.getElementById("totalprize5").style.display = "none";

  document.getElementById("pl1").style.display = "none";
  document.getElementById("pl2").style.display = "none";
  document.getElementById("pl3").style.display = "flex";
  document.getElementById("pl4").style.display = "none";
  document.getElementById("pl5").style.display = "none";


}

function pluse4(){
  // document.getElementById("minus1").style.display = "none";
  // document.getElementById("minus2").style.display = "none";
  // document.getElementById("minus3").style.display = "none";
  // document.getElementById("minus4").style.display = "none";
  // document.getElementById("minus5").style.display = "none";

  document.getElementById("prize1").style.display = "none";
  document.getElementById("prize2").style.display = "none";
  document.getElementById("prize3").style.display = "none";
  document.getElementById("prize4").style.display = "flex";
  document.getElementById("prize5").style.display = "none";

  document.getElementById("totalprize1").style.display = "none";
  document.getElementById("totalprize2").style.display = "none";
  document.getElementById("totalprize3").style.display = "none";
  document.getElementById("totalprize4").style.display = "flex";
  document.getElementById("totalprize5").style.display = "none";

  document.getElementById("pl1").style.display = "none";
  document.getElementById("pl2").style.display = "none";
  document.getElementById("pl3").style.display = "none";
  document.getElementById("pl4").style.display = "flex";
  document.getElementById("pl5").style.display = "none";



}

function pluse5(){
  // document.getElementById("minus1").style.display = "none";
  // document.getElementById("minus2").style.display = "none";
  // document.getElementById("minus3").style.display = "none";
  // document.getElementById("minus4").style.display = "none";
  // document.getElementById("minus5").style.display = "none";

  document.getElementById("prize1").style.display = "none";
  document.getElementById("prize2").style.display = "none";
  document.getElementById("prize3").style.display = "none";
  document.getElementById("prize4").style.display = "none";
  document.getElementById("prize5").style.display = "flex";

  document.getElementById("totalprize1").style.display = "none";
  document.getElementById("totalprize2").style.display = "none";
  document.getElementById("totalprize3").style.display = "none";
  document.getElementById("totalprize4").style.display = "none";
  document.getElementById("totalprize5").style.display = "flex";

  document.getElementById("pl1").style.display = "none";
  document.getElementById("pl2").style.display = "none";
  document.getElementById("pl3").style.display = "none";
  document.getElementById("pl4").style.display = "none";
  document.getElementById("pl5").style.display = "flex";


}


function paymenttime(){
  document.getElementById("buyarea2").style.left = "0px";
}

//--------------------------------------------------------------------------------------------------------- add order
function closebuy(){
            document.getElementById("buypage").style.display = "none";
            document.getElementById("shosebuy1").style.display = "none";
            document.getElementById("shosebuy2").style.display = "none";
            document.getElementById("shosebuy3").style.display = "none";
            document.getElementById("shosebuy4").style.display = "none";
            document.getElementById("shosebuy5").style.display = "none";
            document.getElementById("shosebuy6").style.display = "none";
            document.getElementById("shosebuy7").style.display = "none";
            document.getElementById("shosebuy8").style.display = "none";
            document.getElementById("shosebuy9").style.display = "none";
            document.getElementById("shosebuy10").style.display = "none";
            document.getElementById("shosebuy11").style.display = "none";
            document.getElementById("shosebuy12").style.display = "none";
            document.getElementById("buyarea2").style.left = "-350px";
}

function i1(){
  document.getElementById("buypage").style.display = "flex";
  document.getElementById("shosebuy1").style.display = "flex";
}

function i2(){
  document.getElementById("buypage").style.display = "flex";
  document.getElementById("shosebuy2").style.display = "flex";
}

function i3(){
  document.getElementById("buypage").style.display = "flex";
  document.getElementById("shosebuy3").style.display = "flex";
}

function ii1(){
  document.getElementById("buypage").style.display = "flex";
  document.getElementById("shosebuy4").style.display = "flex";
}

function ii2(){
  document.getElementById("buypage").style.display = "flex";
  document.getElementById("shosebuy5").style.display = "flex";
}

function ii3(){
  document.getElementById("buypage").style.display = "flex";
  document.getElementById("shosebuy6").style.display = "flex";
}

function iii1(){
  document.getElementById("buypage").style.display = "flex";
  document.getElementById("shosebuy7").style.display = "flex";
}

function iii2(){
  document.getElementById("buypage").style.display = "flex";
  document.getElementById("shosebuy8").style.display = "flex";
}

function iii3(){
  document.getElementById("buypage").style.display = "flex";
  document.getElementById("shosebuy9").style.display = "flex";
}

function iv1(){
  document.getElementById("buypage").style.display = "flex";
  document.getElementById("shosebuy10").style.display = "flex";
}

function iv2(){
  document.getElementById("buypage").style.display = "flex";
  document.getElementById("shosebuy11").style.display = "flex";
}

function iv3(){
  document.getElementById("buypage").style.display = "flex";
  document.getElementById("shosebuy12").style.display = "flex";
}

function confirmOrder() {
    alert("Order Confirmed !");
    document.getElementById("buypage").style.display = "none";
  }