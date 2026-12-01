//  C12_interrupt_flowchart_script.js
//  Mitchell Crooks
//  UT-EdX Embedded Systems course
//  created: 8/16/13
//  last edit: 10/9/13
//  
//  This file contains functions to enable an interactive animation of a 
//  program flowchart and timeline demonstrating multi-thread program execution and 
//  interrupt handling.

//  Must be used with time-graph.js for time profile functionality.

var interval;    //animation timer
var interval2;   // another animation timer
var timestep=0;  // how we keep track of where we are and what to do in "main" flowchart
var innerstepct=0;  //innertimesteps for flashing
var eventstep=0;  // how we keep track of where we are in the event flowchart
var eventct=0;   // inner timestep for flashing in the event flow
var thread=0;    //0==main, 1==ISR
var input;       // will hold input value
var status=0;    //0==no data 1==data
var timegraphBusy=0;
var mygraph;   //holder for time graph
var anim_active=0;  //used for pause/play and to prevent/allow fxns to operate at different times


//  ******* begins flowchart animation and resumes after pause**********
function startAnimate(){
  if (!timegraphBusy){   //what does this do??
    //mygraph = new time_graph('raphael_canvas',{height:300,types:[1,0,0,2],number:4,duration:10,period:100,names:["name 1","name 2","name 3","name 4"]});
    timegraphBusy=1;
    //mygraph.set_newvalues (['1',,'','0']);
  }
  if (anim_active){return;}
  anim_active=1;
  mygraph.play();
  //thread=0;
  interval = setInterval(periodicCall, 250);
}

//  ******* effective to pause animation *******************************
function stopAnimate(){
  clearInterval(interval);
  anim_active=0;
  mygraph.pause();
}

//  ******* stop animation and reset to original state **************************
function resetAnimate(){
  stopAnimate();
  mygraph.reset();
  timestep=0;
  innerstepct=0;
  eventstep=0;
  eventct=0;
  thread=0;
  //timegraphBusy=0;
  updateImage();
  input=document.getElementById('indata');
  input.value='';
  //flwcht=document.getElementById('flowchart');
  //flwcht.src='prgm_interrupt_flwcht2.svg';  // TODO: find a better way to reload image - done: see updateImage()
}

function updateImage()
{
    var holder = document.getElementById("raphael_canvas");
    var old_image=document.getElementById('flowchart');
    var node=document.createElement('embed')
    node.setAttribute('id','flowchart');
    node.setAttribute('src','prgm_interrupt_flwcht2.svg');
    node.setAttribute('style',"height:25%; width:50%");
    old_image.parentNode.removeChild(old_image);
    var image_new = holder.appendChild(node);
}

//  ************** initialize raphael graph generator*******************
function init(){

  mygraph = new time_graph('raphael_canvas',{height:300,types:[1,0,0,2],number:4,duration:10,period:100,names:["Input","ISR","Main","Status"]});
  mygraph.set_newvalues (['1',,'','0']);
  //graph_initialize('raphael_canvas',{height:300,types:[1,0,0,2],number:4,duration:10,period:100,names:["name 1","name 2","name 3","name 4"]});
  //graph_set([1,,' ',0]);
}

//********************Checks that input is in proper format, then sets "interrupt" flag, thread*********
function processinput(){
  if (status==1||thread==1||!(anim_active)){return;}  // return if already in data transmit/ ISR or anim paused
  elem=document.getElementById('indata');
  string=elem.value;
  if (!string){
    alert('You must enter some data');
    return;
  } 
  if(!(isHex(string))){
    alert('Please enter a correctly formatted 4-digit hex value');
    return;
  }
  //alert(string);
  input=string;
  clearInterval(interval);  //added: pause main flowchart periodic interval
  thread=1;
  interval2 = setInterval(periodicCall_input, 100);
}

//************* returns true if value is hex, false if not hex in format (0x****)  ***********
function isHex(string){
  var i;
  if (string[0] != 0 || string[1] != 'x'){return false;}
  for (i=2;i<string.length;i+=1){
    if(!(string[i]>='0' && string[i]<='9')&&!(string[i]>='A' && string[i]<='F')&&!(string[i]>='a' && string[i]<='f')){
      return false;
    } 
  }
  return true;  //if this is executed, string is a corrctly formatted (0x****) hex number of any length
}

//  ******* this function animates the input time graph when input is transmitted (a toggle)
function periodicCall_input(){
  if(status==1){return;}
  if (periodicCall_input.count==undefined){
    periodicCall_input.count=0;
    periodicCall_input.value=1;
  }
  //if (periodicCall_input.count==0){
  //  clearInterval(interval);  // pause main flowchart periodic interval
  //}
    if (periodicCall_input.value==0){
      mygraph.set_newvalues (['1',,,]);
      periodicCall_input.value=1;
    }else{
      mygraph.set_newvalues (['0',,,]);
      periodicCall_input.value=0;
    }
    if(periodicCall_input.count==7){
      periodicCall_input.count=0;
      clearInterval(interval2);
      interval = setInterval(periodicCall, 250);  //restart main flowchart interval
      return;
    }
    periodicCall_input.count+=1;
}


//  ******* this function determines which flowchart thread to animate based on the global var thread
//  ******* thread: 0==main, 1==ISR
//  ******* the periodic timer calls this function (see function startAnimate())
function periodicCall(){
  switch(thread){
    case 0:
      step();
      break;
      
    case 1:
      stepInt(); 
      break;
    
  }
}

//  *******  Thia function animates the 'Main' thread *********
function step(){
  var svg=document.getElementById('flowchart').getSVGDocument();
  switch(timestep){
    case 0:
      flashBox("main");
      break;
    
    case 1:
      flashArrow('a1');  
      break;
  
    case 2:
      mygraph.set_newvalues ([,,'A',]);
      flashBox('A');
      break;

    case 3:
      flashArrow('a2');
      break;

    case 4:
      mygraph.set_newvalues ([,,'C',]);
      flashBox('C');
      break;
    
/*    case 5:
      if(status==0){
        flashArrow('a3','la2','a1');
        if(innerstepct==0){timestep=2;}
      } else{
        flashArrow('a4');
      }
      break;    
*/    


    case 5:
      if(status==0){
        timestep=6;
        innerstepct=0;
      } else{
        timestep=7;
        innerstepct=0;
      }
      break
      
    case 6:
      flashArrow('a3','la2','a1');
      if(innerstepct==0){timestep=2;}
      break;
      
    case 7:
      flashArrow('a4');
      break;    
    

    case 8:  //case 6:
      statdig=svg.getElementById('statdig');
      stattxt=svg.getElementById('stattext');
      mygraph.set_newvalues ([,,'D',]);
      flashBox('D');
      if(innerstepct==2){
        statdig.firstChild.nodeValue=0;
        statdig.style.fill='red';
        stattxt.firstChild.nodeValue='Empty';
        stattxt.style.fill='red';
        status=0;
        mygraph.set_newvalues ([,,,'0']);
      }
      if(innerstepct==0){
        statdig.style.fill='blue';        
        stattxt.style.fill='blue';                
      }      
      break;
       
    case 9:  //case 7:
      flashArrow('la2','a1','la1');
      if(innerstepct==0){timestep=2;}
      break;    
  }    
}

//  *******  This function animates the 'ISR' thread *********
function stepInt(){
  var svg=document.getElementById('flowchart').getSVGDocument();
  switch(eventstep){
    case 0:
      mygraph.set_newvalues ([,'B',' ',]);
      var text=svg.getElementById('ISR');
      text.parentNode.style.fill="red";
      flashArrowInt("ISRline");
      if (eventct==2||eventct==0){
        text.parentNode.style.fill="black";
      }
      break;
    
    case 1:
      flashArrowInt('ia1');  
      break;
  
    case 2:
//      datatxt=svg.getElementById('datatext');
//      datatxt.firstChild.nodeValue=input;
//      datatxt.style.fill='red';
      flashBoxInt('read');
//      if(eventct==0){datatxt.style.fill='black';}
      break;

    case 3:
      flashArrowInt('ia2');
      break;

    case 4:
      mailtxt=svg.getElementById('mailtext');
      statdig=svg.getElementById('statdig');
      stattxt=svg.getElementById('stattext');
      mailtxt.firstChild.nodeValue=input;
      mailtxt.style.fill='red';
      flashBoxInt('B');
      if(eventct==2){
        mygraph.set_newvalues ([,,,'1']);
        statdig.firstChild.nodeValue=1;
        statdig.style.fill='red';
        stattxt.firstChild.nodeValue='Full';
        stattxt.style.fill='red';
        status=1;
      }
      if(eventct==0){
        mailtxt.style.fill='black';
      }      
      break;
    
    case 5:
      flashArrowInt('ia3');
      break;    
    
    case 6:
      var text=svg.getElementById('return');
      text.parentNode.style.fill="red";
      flashArrowInt("retline");
      if (eventct==2||eventct==0){
        text.parentNode.style.fill="black";
      }
      if (eventct==0){
        eventstep=0;
        thread=0;
        mygraph.set_newvalues ([,' ',,]);
      }
      break;
  }    
}

//  **flashBox**  This function can be used to flash polygons with id in the opening polygon tag in an SVG
//  Flashes twice, i.e. white, red, white, red, white
//  Input: any number of ids for polygon elements (or elements with fill attr) in SVG
function flashBox(){
  svg=document.getElementById('flowchart').getSVGDocument();
  innerstepct = (innerstepct+1)%5;
  if (innerstepct == 0){
    timestep += 1;
  } else{
    for (j=0;j<arguments.length;j+=1){
      if(arguments[j]){
	    box=svg.getElementById(arguments[j]);
	    color=box.style.fill;
	    if (color == "rgb(255, 255, 255)"||color == "none"){
	      box.style.fill = "red";
	    }else{
	      box.style.fill = "none";
	    }
      }
    }
  }
}

//  **flasharrow**  This function can be used to flash arrows or lines (within <g id="yourarrow">...</g> tags) in an SVG
//  flashes once, i.e. black, red, black
//  input: any number of ids for group elements containing lines and arrow elements in SVG
function flashArrow(){
  svg=document.getElementById('flowchart').getSVGDocument();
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

//  **flashBoxInt**  This function can be used to flash polygons with id in the opening polygon tag in an SVG
//  flashes twice, i.e. white, red, white, red, white
//  input: any number of ids for polygon elements (or elements with fill attr) in SVG
function flashBoxInt(){
  svg=document.getElementById('flowchart').getSVGDocument();
  eventct = (eventct+1)%5;
  if (eventct == 0){
    eventstep += 1;
  } else{
    for (j=0;j<arguments.length;j+=1){
      if(arguments[j]){
	    box=svg.getElementById(arguments[j]);
	    color=box.style.fill;
	    if (color == "rgb(255, 255, 255)"||color == "none"){
	      box.style.fill = "red";
	    }else{
	      box.style.fill = "none";
	    }
      }
    }
  }
}

//  **flasharrowInt**  This function can be used to flash arrows or lines (within <g id="yourarrow">...</g> tags) in an SVG
//  flashes once, i.e. black, red, black
//  input: any number of ids for group elements containing lines and arrow elements in SVG
function flashArrowInt(){
  svg=document.getElementById('flowchart').getSVGDocument();
  eventct = (eventct+1)%3;
  if (eventct == 0){
    eventstep += 1;
  } else{
  for(var j=0;j<arguments.length;j+=1){
    if(arguments[j]){
      arrow=svg.getElementById(arguments[j]);
      for (i=0;i<3;i+=1){
        var tempnode=arrow.children[i];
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

