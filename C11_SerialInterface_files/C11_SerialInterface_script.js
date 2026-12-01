//  filename: C11_SerialInterface_script.js
//  Mitchell Crooks, Siavash Zangeneh
//  UT-EdX Embedded Systems course
//  created: 9/5/13
//  last edit: 11/30/2013
//  
//  This file contains all the necessary scripts for module 11 components to work


var paral_anim = {
  start_positions: [60,72],
  end_positions: [500,512],
  counter: 1,
  running: false,
  interval: null,
  paper: null,
  circle: null,
  txfe: null,
  txff: null,
  rxfe: null,
  rxff: null,
  objects: null,  
  write_to_dr: null,
  send_dr_to_shift: null,
  send_tx_to_rx: null,
  send_shift_to_dr: null,
  read_from_dr: null,
  reset: null,
  activate_button: null,
  deactivate_button: null,
  button: null,
  playpause: null,
  
};

paral_anim.write_to_dr = function(object, binaryString){
  object.holder.animate({x: 265,y:180},500);
  setTimeout(function () {
    object.holder.remove();
    object.holder = paral_anim.paper.text(265,180,binaryString).attr({'font-size': '24',fill: 'red'}).transform("s0");
    object.holder.animate({transform: "s1"},500);
  },500);
};

paral_anim.send_dr_to_shift = function(object){
  object.holder.animate({y:125},500);
  setTimeout(function(){
    paral_anim.txfe.attr("text","0");
  }, 300);
  setTimeout(function(){
    paral_anim.txfe.attr("text","1");
  }, 1100);
  setTimeout(function(){
    object.holder.animate({y:72},500);
  },1000);
  setTimeout(function(){
    object.holder.attr('text',"1  "+object.holder.attr('text')+"  0");
  },1500);
};

paral_anim.send_tx_to_rx = function (object){
  bits = new Array();
  bits[0] = 0;
  text = object.holder.attr("text");  
  j=10;
  for (i=1;i<9;i++){
    bits[i] = text[j--];
  }
  bits[9] = 1;
  object.holder.remove();
  object.holder = new Array();
  object.holder[0] = paral_anim.paper.text(338,72,bits[0]).attr({'font-size': '24',fill: 'red'});
  for (i=1;i<9;i++){
    object.holder[i] = paral_anim.paper.text(310+13.14-(13.14*i),72,bits[i]).attr({'font-size': '24',fill: 'red'});
  }
  object.holder[9] = paral_anim.paper.text(192,72,bits[9]).attr({'font-size': '24',fill: 'red'});
  object.holder[0].animate({x: 820, y: 75, fill: 'blue'},2000);
  for (i=1;i<9;i++){
    
      temp_x =(792+13.14-(13.14*i));
      animation_temp = Raphael.animation({x: temp_x, y: 75, fill: 'blue'},2000);
      object.holder[i].animate(animation_temp.delay(500*i)); 

  }
  animation_temp = Raphael.animation({x: 674, y: 75, fill: 'blue'},2000);
  object.holder[9].animate(animation_temp.delay(4500)); 
};

paral_anim.send_shift_to_dr = function (object){
  text = "";
  for (i=8;i>0;i--){
    text = text + object.holder[i].attr('text');
  }
  for(i=0;i<10;i++){
    object.holder[i].remove();
  }
  object.holder[0] = paral_anim.paper.text(745,75,text).attr({'font-size': '24',fill: 'blue'});
  object.holder[0].animate ({x:748, y:145},500);
  object.holder[1] = paral_anim.paper.text(666,145,"0000").attr({'font-size': '24',fill: 'green'}).transform("s0");
  object.holder[1].animate({transform: "s1"},500);
  setTimeout(function(){
    paral_anim.rxfe.attr("text","0");
  }, 300);
  setTimeout(function(){
    paral_anim.rxfe.attr("text","1");
  }, 1100);
  setTimeout(function(){
    object.holder[0].animate ({y:193},500);
    object.holder[1].animate ({y:193},500);
  }, 1000);
}

paral_anim.read_from_dr = function(object, index){
  object.holder[1].animate({transform: "s0"},500);
  object.holder[0].animate({transform: "s0"},300);
  //object.holder[0].animate({x: end_positions[0]},500);
  setTimeout(function () {
    text = object.holder[0].attr('text');
    ascii = parseInt(text,2);
    ascii = String.fromCharCode(ascii);
    object.holder[0].remove();
    object.holder[1].remove();
    object.holder[0] = paral_anim.paper.text(745,193,ascii).attr({'font-size': '24',fill: 'blue'});
    object.holder[0].animate({x: paral_anim.end_positions[index]},600);
  },500);

};

paral_anim.reset = function(){
  with(paral_anim){
    if (objects[0].holder){
      objects[0].holder[0].remove();
    }
    if (objects[1].holder){
      objects[1].holder[0].remove();
    }
    objects[0].holder = paper.text(start_positions[0],180,"H").attr({'font-size': '24',fill: 'red'});
    objects[1].holder = paper.text(start_positions[1],180,"i").attr({'font-size': '24',fill: 'red'});
  }
}

paral_anim.activate_button = function(label, string){
  if (paral_anim.running == false){
    document.getElementById("paral_anim_b1").value = label;
    document.getElementById("paral_anim_text").innerHTML = string;
  }
}

paral_anim.deactivate_button = function(){
  document.getElementById("paral_anim_b1").value = "";
  document.getElementById("paral_anim_text").innerHTML = "";
}  

paral_anim.button = function(){
  switch(paral_anim.counter){
    case 1:
      with(paral_anim){
        deactivate_button();
        write_to_dr(objects[0],"01001000");
        counter = 0;
      }
      setTimeout(function () {
        with(paral_anim){
          counter = 2;
          activate_button('Next',"Click Next to Send 'H' to shift register");
        }
      },1000);
    break;
    case 2:
      with(paral_anim){
        deactivate_button();
        send_dr_to_shift(objects[0]);
        counter = 0;
      }
      setTimeout(function () {
        with(paral_anim){
          counter = 3;
          activate_button('Next',"Click Next to Transmit 'H' to the other device and send 'i' to the data register");
        }
      },1500);
    break;
    case 3:
      with(paral_anim){
        deactivate_button();
        send_tx_to_rx(objects[0]);
        write_to_dr(objects[1],"01101001");
        counter = 0;
      }
      setTimeout(function () {
        with(paral_anim){
          counter = 4;
          activate_button('Next',"Click Next to receive 'H' from the shift register and send 'i' to the shift register");
        }
      },6600);
    break;
    case 4:
      with(paral_anim){
        deactivate_button();
        send_shift_to_dr(objects[0]);
        send_dr_to_shift(objects[1]);
        counter = 0;
      }
      setTimeout(function () {
        with(paral_anim){
          counter = 5;
          activate_button('Next',"Click Next to receive 'H' from the data register and transmit 'i' to the other Device");
        }
      },1500);
    break;
    case 5:
      with(paral_anim){
        deactivate_button();
        read_from_dr(objects[0],0);
        send_tx_to_rx(objects[1]);
        counter = 0;
      }
      setTimeout(function () {
        with(paral_anim){
          counter = 6;
          activate_button('Next',"Click Next to receive 'i' from the shift register");
        }
      },6600);
    break;
    case 6:
      with(paral_anim){
        deactivate_button();
        send_shift_to_dr(objects[1]);
        counter = 0;
      }
      setTimeout(function () {
        with(paral_anim){
          counter = 7;
          activate_button('Next',"Click Next to receive 'i' from the data register");
        }
      },1500);
    break;
    case 7:
      with(paral_anim){
        deactivate_button();
        read_from_dr(objects[1],1);
        counter = 0;
      }
      setTimeout(function () {
        with(paral_anim){
          counter = 8;
          activate_button('Reset',"Click Reset to do the process again");
        }
      },1200);
    break;
    case 8:
      with(paral_anim){
        counter = 1;
        reset();
        activate_button('Start',"Click Start to Send 'H' to the data register");
      }
    break;
    default:
    break;
  }
}

paral_anim.playpause = function (){
  if(paral_anim.running == false){
    paral_anim.interval = setInterval(paral_anim.button,100);
    paral_anim.running = true;
    document.getElementById("paral_anim_b2").value="Pause";
  } else {
    clearInterval(paral_anim.interval);
    paral_anim.running = false;
    document.getElementById("paral_anim_b2").value="Run";
  }
}

$(function(){
  paral_anim.paper = Raphael("parallel_animation_holder");
  paral_anim.paper.setViewBox(100,20,800,300,true);
  paral_anim.paper.canvas.setAttributeNS("http://www.w3.org/XML/1998/namespace", "xml:space","preserve");

  with (paral_anim){
    paper.image("https://studio.edx.org/c4x/UTAustinX/UT.6.01x/asset/c11-serial_picture.png",40,0,1000,250);
    txfe = paper.text(378,128,"1").attr({'font-size': '24',fill: 'red'});
    txff = paper.text(378,163,"0").attr({'font-size': '24',fill: 'red'});
    rxfe = paper.text(860,126,"1").attr({'font-size': '24',fill: 'blue'});
    rxff = paper.text(860,161,"0").attr({'font-size': '24',fill: 'blue'});
    objects = new Array();
    objects[0] = new Object();
    objects[1] = new Object();
    reset();
  }
});

var timestep=0;
var innerstepct=0;
var colorsave;
var wait=0;
var countflag=0;
var interval1=null;
var interval2=null;
var status=0;  // status: 0==busy 1==ready
var nextstatus=0;
var animBusy=0;  // set when an animation is running to prevent another from starting.  Automatically cleared upon anim termination.


//************************************* Generic functions to animate SVG flowcharts  *****************************

//  **flashBox**  This function can be used to flash polygons with an id in the opening polygon tag in an SVG
//  Flashes twice, i.e. white, red, white, red, white
//  Input: any number of ids for polygon elements (or elements with fill attr) in SVG
//  perform function calls as follows: flashArrow('SVGembedId',['yourpoly1','yourpoly2', ...]);  
//  where 'SVGembedID' is the Id of the html tag containing the embeded SVG, and the second argument is an array of strings of polygon Ids within the SVG file.
function flashBox(parentId,elementIds){
  svg=document.getElementById(parentId).getSVGDocument();
  innerstepct = (innerstepct+1)%5;
  if (innerstepct == 0){
    timestep += 1;
  } else{
    for (j=0;j<elementIds.length;j+=1){
      if(elementIds[j]){
	    box=svg.getElementById(elementIds[j]);
	    color=box.style.fill;
	    if (innerstepct==1){colorsave=color;}
	    if (color != "red"){
	      box.style.fill = "red";
	    }else{
	      box.style.fill = colorsave;
	    }
      }
    }
  }
}




//  **flashArrow**  This function can be used to flash arrows or lines (within <g id="yourarrow">...</g> tags) in an SVG
//  flashes once, i.e. black, red, black
//  input: any number of ids for group elements containing lines and arrow elements in SVG
//  perform function calls as follows: flashArrow('SVGembedId',['yourarrow1','yourarrow2', ...]);  
//  where 'SVGembedID' is the Id of the tag containing the embeded SVG, and the second argument is an array of strings of group Ids within the SVG file.
function flashArrow(parentId,elementIds){
  svg=document.getElementById(parentId).getSVGDocument();
  innerstepct = (innerstepct+1)%3;
  if (innerstepct == 0){
    timestep += 1;
  } else{
  for(var j=0;j<elementIds.length;j+=1){
    if(elementIds[j]){
      arrow=svg.getElementById(elementIds[j]);
      for (i=0;i<3;i+=1){
        tempnode=arrow.children[i];
        color=tempnode.style.fill;
        if (color != "red"){
          tempnode.style.fill = "red";
          tempnode.style.stroke = "red";
        }else{
          tempnode.style.fill = "black";
          tempnode.style.stroke = "black";
        }
      }  
    }
  }  
  }
}





//************************************* The functions below are for Blind Cycle flowchart animaton *****************************
//************************************* Some global variables are shared with Busy Wait routines********************************


//  ******* begins Blind Cycle flowchart animation **********
function BCstartAnimate(){
  if (animBusy){return;} // return if animation already playing
  animBusy=1;
  time=document.getElementById('waittime');
  if(!time.value){
    alert('Please enter a time to wait');
    return;
  }
  if(time.value<1 || time.value >10){
    alert('Please enter a number between 1 and 10.');
    return;
  }
  wait=time.value;
  svg=document.getElementById('BCflowchart').getSVGDocument();
  nextstatus=0;
  timestep=0;
  innertimestep=0;
  interval1 = setInterval("BCstep()", 250);
}

//  ******* animates countdown to wait *********
function countdown(){
  svg=document.getElementById('BCflowchart').getSVGDocument();
  waittxt=svg.getElementById('waittime');
  switch(countflag){
    case 0:
      if(wait==0){
        clearInterval(interval2);
        waittxt.style.fill="black";
      }
      waittxt.style.fill="black";
      countflag^=1;  // toggle countflag
      break;
    case 1:
      waittxt.style.fill="red";
      wait-=1;
      waittxt.firstChild.nodeValue=wait;
      countflag^=1;  // toggle countflag
      break;
  }
}


//  *******  This function animates the 'Blind Cycle' thread *********
function BCstep(){
  var svg=document.getElementById('BCflowchart').getSVGDocument();
  switch(timestep){
    case 0:
      flashBox('BCflowchart',["in"]);
      break;
    
    case 1:
      flashArrow('BCflowchart',['a1']);  
      break;
  
    case 2:
      if(interval2==null){
        waittxt=svg.getElementById('waittime');
        waittxt.firstChild.nodeValue=wait;
        waittxt.style.fill="red";
        interval2 = setInterval("countdown()", 400);
      }
      flashBox('BCflowchart',['wait']);   // this 'wait' is an id in a polygon tag within the SVG file and is NOT the global variable wait
      if(innerstepct==0 && wait){timestep=2;}      
      break;

    case 3:
      flashArrow('BCflowchart',['a2']);
      break;

    case 4:
      flashBox('BCflowchart',['read']);
      break;
    
    case 5:
      flashArrow('BCflowchart',['a3']);
      break;    
    
    case 6:
      flashBox('BCflowchart',['return']);
      if (innerstepct==0){
        clearInterval(interval1);
        interval1=null;
        interval2=null;
        waittxt=svg.getElementById('waittime');
        waittxt.firstChild.nodeValue='-';
        animBusy=0;
      }
      break;
  }    
}


/*//  **flashBox**  This function can be used to flash polygons with id in the opening polygon tag in an SVG
//  Flashes twice, i.e. white, red, white, red, white
//  Input: any number of ids for polygon elements (or elements with fill attr) in SVG
function BCflashBox(){
  svg=document.getElementById('BCflowchart').getSVGDocument();
  innerstepct = (innerstepct+1)%5;
  if (innerstepct == 0){
    timestep += 1;
  } else{
    for (j=0;j<arguments.length;j+=1){
      if(arguments[j]){
	    box=svg.getElementById(arguments[j]);
	    color=box.style.fill;
	    if (innerstepct==1){colorsave=color;}
	    if (color != "red"){
	      box.style.fill = "red";
	    }else{
	      box.style.fill = colorsave;
	    }
      }
    }
  }
}

//  **flasharrow**  This function can be used to flash arrows or lines (within <g id="yourarrow">...</g> tags) in an SVG
//  flashes once, i.e. black, red, black
//  input: any number of ids for group elements containing lines and arrow elements in SVG
function BCflashArrow(){
  svg=document.getElementById('BCflowchart').getSVGDocument();
  innerstepct = (innerstepct+1)%3;
  if (innerstepct == 0){
    timestep += 1;
  } else{
  for(var j=0;j<arguments.length;j+=1){
    if(arguments[j]){
      arrow=svg.getElementById(arguments[j]);
      for (i=0;i<3;i+=1){
        tempnode=arrow.children[i];
        color=tempnode.style.fill;
        if (color != "red"){
          tempnode.style.fill = "red";
          tempnode.style.stroke = "red";
        }else{
          tempnode.style.fill = "black";
          tempnode.style.stroke = "black";
        }
      }  
    }
  }  
  }
}
*/
//************************************* The functions below are for Busy Wait flowchart animaton *****************************
//************************************* Some global variables are shared *****************************************************

//  ******* begins flowchart animation **********
function BWstartAnimate(){
  if (animBusy){return;} // do nothing if animation is already playing
  animBusy=1;
  var Sbutton=document.getElementById('startbutton');
  var Rbutton=document.getElementById('readybutton');
  var text=document.getElementById('text');
  Sbutton.style="";
  Rbutton.style="background-color:yellow; border-bottom-color:red; height:45px; width:100px; font-size:large;";
  text.style="font-weight:bold; font-size:large;";
  nextstatus=0;
  timestep=0;
  innertimestep=0;
  interval = setInterval("BWstep()", 250);
}

//  ******* click to indicate I/O device is ready *******
function ready(){
  if(!animBusy || nextstatus){return;}  // do nothing if animation is NOT playing or ready has already been pushed
  var svg=document.getElementById('BWflowchart').getSVGDocument();
  stattxt=svg.getElementById('stattext');
  stattxt.firstChild.nodeValue='Ready';
  stattxt.style.fill='red';
  nextstatus=1;
}

//  *******  This function animates the 'Busy Wait' thread *********
function BWstep(){
  var svg=document.getElementById('BWflowchart').getSVGDocument();
  switch(timestep){
    case 0:
      flashBox('BWflowchart',["input"]);
      break;
    
    case 1:
      flashArrow('BWflowchart',['a1']);  
      break;
  
    case 2:
      flashBox('BWflowchart',['statusbox']);
      if(innerstepct==0){status=nextstatus;}      
      break;

    case 3:
      if(status==0){
        flashArrow('BWflowchart',['a4','a1']);
        if(innerstepct==0 && status==0){
          timestep=2;
        }
      } else{
        flashArrow('BWflowchart',['a2']);
        if(innerstepct==0){
          stattxt.style.fill='black';
        }
      }
      break;

    case 4:
      status=0;
      stattxt=svg.getElementById('stattext');
      stattxt.firstChild.nodeValue='Busy';
      stattxt.style.fill='red';
      flashBox('BWflowchart',['read']);
      if(innerstepct==0){
        stattxt.style.fill='black';
      }
      break;
    
    case 5:
      flashArrow('BWflowchart',['a3']);
      break;    
    
    case 6:
      flashBox('BWflowchart',['return']);
      if (innerstepct==0){
        clearInterval(interval);
        var Sbutton=document.getElementById('startbutton');
        var Rbutton=document.getElementById('readybutton');
        var text=document.getElementById('text');
        Sbutton.style="background-color:yellow; border-bottom-color:red; height:45px; width:100px; font-size:large;";
        Rbutton.style=""
        text.style="";
        animBusy=0;
      }
      break;
  }    
}


/*//  **flashBox**  This function can be used to flash polygons with id in the opening polygon tag in an SVG
//  Flashes twice, i.e. white, red, white, red, white
//  Input: any number of ids for polygon elements (or elements with fill attr) in SVG
function BWflashBox(){
  svg=document.getElementById('BWflowchart').getSVGDocument();
  innerstepct = (innerstepct+1)%5;
  if (innerstepct == 0){
    timestep += 1;
  } else{
    for (j=0;j<arguments.length;j+=1){
      if(arguments[j]){
	    box=svg.getElementById(arguments[j]);
	    color=box.style.fill;
	    if (innerstepct==1){colorsave=color;}
	    if (color != "red"){
	      box.style.fill = "red";
	    }else{
	      box.style.fill = colorsave;
	    }
      }
    }
//    colorsave="none";
  }
}

//  **flasharrow**  This function can be used to flash arrows or lines (within <g id="yourarrow">...</g> tags) in an SVG
//  flashes once, i.e. black, red, black
//  input: any number of ids for group elements containing lines and arrow elements in SVG
function BWflashArrow(){
  svg=document.getElementById('BWflowchart').getSVGDocument();
  innerstepct = (innerstepct+1)%3;
  if (innerstepct == 0){
    timestep += 1;
  } else{
  for(var j=0;j<arguments.length;j+=1){
    if(arguments[j]){
      arrow=svg.getElementById(arguments[j]);
      for (i=0;i<3;i+=1){
        tempnode=arrow.children[i];
        color=tempnode.style.fill;
        if (color != "red"){
          tempnode.style.fill = "red";
          tempnode.style.stroke = "red";
        }else{
          tempnode.style.fill = "black";
          tempnode.style.stroke = "black";
        }
      }  
    }
  }  
  }
}

*/


var timestep=0;
var innerstepct=0;
var eventstep=0;
var eventct=0;
var colorsave;
var thread=0; //0==Input 1==interrupt
var fifo_empty=true;  //1==empty 0==some
var countflag=0;
var interval1=null;
var animBusy=0;



//  ******* begins flowchart animation **********
function startAnimate_Int(){
  if (animBusy){return;} // return if animation already playing
  animBusy=1;
  var svg=document.getElementById('Intflowchart').getSVGDocument();
  var directions=document.getElementById('directions');
  directions.innerHTML="Click to trigger interrupt:";
  var button=document.getElementById("IntStartButton");
  button.value="Click";
  button.setAttribute ("onclick", "IntRequest();");
  timestep=0;
  innerstepct=0;
  eventstep=0;
  eventct=0;
  thread=0;
  interval1 = setInterval("Intstep()", 250);
}

function IntRequest(){
  //alert('hi');
  thread=1;
}



//  *******  This function animates the 'Input' thread *********
function Intstep(){
  if (thread==1){
    stepISR();
    return;
  }
  var svg=document.getElementById('Intflowchart').getSVGDocument();
  switch(timestep){
    case 0:
      flashBox('Intflowchart',["Input"]);
      break;
    
    case 1:
      flashArrow('Intflowchart',['a1']);  
      break;
  
    case 2:
      flashBox('Intflowchart',['fifocheck']);   // this 'wait' is an id in a polygon tag within the SVG file and is NOT the global variable wait
      break;

    case 3:
      if(fifo_empty==true){
        flashArrow('Intflowchart',['a1','la1']);      
        if(innerstepct==0 && fifo_empty==true){
          timestep=2;
        }
        if(innerstepct==0 && fifo_empty==false){
          timestep=3;
        }
      } 
      else {
        flashArrow('Intflowchart',['a2']);      
      }
      break;

    case 4:
      flashBox('Intflowchart',['get']);
      fifo_empty=true;
      break;
    
    case 5:
      flashArrow('Intflowchart',['a3']);
      break;    
    
    case 6:
      flashBox('Intflowchart',['ret']);
      if (innerstepct==0){
        clearInterval(interval1);
        interval1=null;
		var directions=document.getElementById('directions');
		directions.innerHTML="";
		var button=document.getElementById("IntStartButton");
		button.value="Start";
		button.setAttribute ("onclick", "startAnimate_Int();");
        animBusy=0;
      }
      break;
  }    
}

//  *******  This function animates the 'ISR' thread *********
function stepISR(){
    switch(eventstep){
    case 0:
      flashArrowInt('Intflowchart',['ia1','intline']);      
      break;
    
    case 1:
      flashBoxInt('Intflowchart',['read']);  
      break;
  
    case 2:
      flashArrowInt('Intflowchart',['ia2']);   
      break;

    case 3:
      flashBoxInt('Intflowchart',['put']);  
      fifo_empty=false;
      break;
      
    case 4:
      flashArrowInt('Intflowchart',['ia3','retline']);   
      if(eventct==0){thread=0;}
      break;
      
    }


}


//  **flashBox**  This function can be used to flash polygons with an id in the opening polygon tag in an SVG
//  Flashes twice, i.e. white, red, white, red, white
//  Input: any number of ids for polygon elements (or elements with fill attr) in SVG
//  perform function calls as follows: flashArrow('SVGembedId',['yourpoly1','yourpoly2', ...]);  
//  where 'SVGembedID' is the Id of the html tag containing the embeded SVG, and the second argument is an array of strings of polygon Ids within the SVG file.
function flashBox(parentId,elementIds){
  svg=document.getElementById(parentId).getSVGDocument();
  innerstepct = (innerstepct+1)%5;
  if (innerstepct == 0){
    timestep += 1;
  } else{
    for (j=0;j<elementIds.length;j+=1){
      if(elementIds[j]){
	    box=svg.getElementById(elementIds[j]);
	    color=box.style.fill;
	    if (innerstepct==1){colorsave=color;}
	    if (color != "red"){
	      box.style.fill = "red";
	    }else{
	      box.style.fill = colorsave;
	    }
      }
    }
  }
}




//  **flashArrow**  This function can be used to flash arrows or lines (within <g id="yourarrow">...</g> tags) in an SVG
//  flashes once, i.e. black, red, black
//  input: any number of ids for group elements containing lines and arrow elements in SVG
//  perform function calls as follows: flashArrow('SVGembedId',['yourarrow1','yourarrow2', ...]);  
//  where 'SVGembedID' is the Id of the tag containing the embeded SVG, and the second argument is an array of strings of group Ids within the SVG file.
function flashArrow(parentId,elementIds){
  svg=document.getElementById(parentId).getSVGDocument();
  innerstepct = (innerstepct+1)%3;
  if (innerstepct == 0){
    timestep += 1;
  } else{
  for(var j=0;j<elementIds.length;j+=1){
    if(elementIds[j]){
      arrow=svg.getElementById(elementIds[j]);
      for (i=0;i<3;i+=1){
        tempnode=arrow.children[i];
        color=tempnode.style.fill;
        if (color != "red"){
          tempnode.style.fill = "red";
          tempnode.style.stroke = "red";
        }else{
          tempnode.style.fill = "black";
          tempnode.style.stroke = "black";
        }
      }  
    }
  }  
  }
}

//  **flashBoxInt**  This function can be used to flash polygons with an id in the opening polygon tag in an SVG
//  Flashes twice, i.e. white, red, white, red, white
//  Input: any number of ids for polygon elements (or elements with fill attr) in SVG
//  perform function calls as follows: flashArrow('SVGembedId',['yourpoly1','yourpoly2', ...]);  
//  where 'SVGembedID' is the Id of the html tag containing the embeded SVG, and the second argument is an array of strings of polygon Ids within the SVG file.
function flashBoxInt(parentId,elementIds){
  svg=document.getElementById(parentId).getSVGDocument();
  eventct = (eventct+1)%5;
  if (eventct == 0){
    eventstep += 1;
  } else{
    for (j=0;j<elementIds.length;j+=1){
      if(elementIds[j]){
	    box=svg.getElementById(elementIds[j]);
	    color=box.style.fill;
	    if (eventct==1){colorsave=color;}
	    if (color != "red"){
	      box.style.fill = "red";
	    }else{
	      box.style.fill = colorsave;
	    }
      }
    }
  }
}




//  **flashArrowInt**  This function can be used to flash arrows or lines (within <g id="yourarrow">...</g> tags) in an SVG
//  flashes once, i.e. black, red, black
//  input: any number of ids for group elements containing lines and arrow elements in SVG
//  perform function calls as follows: flashArrow('SVGembedId',['yourarrow1','yourarrow2', ...]);  
//  where 'SVGembedID' is the Id of the tag containing the embeded SVG, and the second argument is an array of strings of group Ids within the SVG file.
function flashArrowInt(parentId,elementIds){
  svg=document.getElementById(parentId).getSVGDocument();
  eventct= (eventct+1)%3;
  if (eventct== 0){
    eventstep += 1;
  } else{
  for(var j=0;j<elementIds.length;j+=1){
    if(elementIds[j]){
      arrow=svg.getElementById(elementIds[j]);
      for (i=0;i<3;i+=1){
        tempnode=arrow.children[i];
        color=tempnode.style.fill;
        if (color != "red"){
          tempnode.style.fill = "red";
          tempnode.style.stroke = "red";
        }else{
          tempnode.style.fill = "black";
          tempnode.style.stroke = "black";
        }
      }  
    }
  }  
  }
}


