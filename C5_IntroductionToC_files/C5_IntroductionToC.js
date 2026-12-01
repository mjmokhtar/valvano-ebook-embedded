  var counter=8;
  var inloop= false;
  var running = false;
  var register;
  var lr;
  var interval;
  

$(function(){
  if (document.getElementById('mytable')){
    register = new Array();
    for (i=0;i<5;i++){
      register[i]=0;
    }
    interval = setInterval(periodicCall, 1000);
  }
});

  function update(){
    switch (counter){
      case 0:
        clearR(4);
        register[0]=register[4];
        setR(0,decToHex(register[0]));
        setR(15,"0x0000067C");
        break;
      case 1:
        clearR(0);
        register[1]=1;
        setR(1,decToHex(register[1]));
        setR(15,"0x00000680");
        break;
      case 2:
        clearR(1);
        lr = "0x00000684";
        setR(14,lr);
        setR(15,"0x00000660");
        break;
      case 3:
        clearR(14);
        register[2]=register[0]+register[1];
        setR(2,decToHex(register[2]));
        setR(15,"0x00000664");
        break;
      case 4:
        clearR(2);
        register[0]=register[2];
        setR(0,decToHex(register[0]));
        setR(15,"0x00000666");
        break;
      case 5:
        clearR(0);
        setR(15,lr);
        break;
      case 6:
        register[4]=register[0];
        setR(4,decToHex(register[4]));
        setR(15,"0x00000686");
        break;
      case 7:
        clearR(4);
        setR(15,"0x0000067A");
        break;
      case 8:  
        setR(0,"0x000007D0");
        register[0]=2000;
        setR(15,"0x0000066C");
        break;
      case 9:  
        clearR(0);
        setR(1,"0x000007D0");
        register[1]=2000;
        setR(15,"0x00000670");
        break;
      case 10:
        clearR(1);
        lr = "0x00000674";
        setR(14,"0x00000674");
        setR(15,"0x00000660");
        break;
      case 11:
        register[3]=register[0];
        setR(3,decToHex(register[3]));
        setR(15,"0x00000676");
        break;
      case 12:
        clearR(3);
        register[4]=0;
        setR(4,decToHex(register[4]));
        setR(15,"0x0000067A");
        break;
        
    }

    if (inloop == true){
      if (counter==0) {
        updateAssembly (0,12);
        updateAssembly (0,7);
        clearC(7,7);
        clearC(12,12);
        setC(0);
      } else if (counter<8) {
        updateAssembly (counter,counter-1);
        if(counter==4){
          clearC(3,3);
        } else if(counter==6){
          clearC(0,5);
        } else if(counter==7){
          clearC(0,2);
          clearC(6,6);
        }
        setC(counter);
      }
      counter=(counter+1)%8;
    } else {
      if (counter>= 8 && counter <=10) {
        updateAssembly (counter,counter-1);
        setC(counter);
        counter ++;
        if (counter==11){
          counter = 3;
        }
      } else if (counter == 3){
        clearR(0);
        updateAssembly (3,10);
        setC(3);
        counter ++;
      } else if (counter == 4){
        updateAssembly (4,3);
        clearC(3,3);
        setC(4);
        counter ++;
      } else if (counter == 5){
        updateAssembly (5,4);
        setC(5)
        counter=11;
      } else if (counter == 11){
        updateAssembly (11,5);
        clearC(3,10);
        setC(11)
        counter=12;
      }  else if (counter == 12){
        updateAssembly (12,11);
        clearC(8,11);
        setC(12);
        inloop =true;
        counter=0;
      } 
    }
  }
    
  function updateAssembly(i,j){
    name = "assembly_"+j;
    previous = document.getElementById(name);
    name = "assembly_"+i;
    next = document.getElementById(name);
    previous.style.backgroundColor = "transparent";
    next.style.backgroundColor = "yellow";
    if(i==2 || i==10){
      name = "address_"+i;
      next = document.getElementById(name);
      next.style.backgroundColor = "rgb(255,63,63)";
    }
    if(j==2 || j==10){
      name = "address_"+j;
      next = document.getElementById(name);
      next.style.backgroundColor = "transparent";
    }
  }
  function setC(i){
    name = "c_"+i;
    next = document.getElementById(name);
    next.style.backgroundColor = "yellow";
    if(i==7){
      name = "c_while";
      next = document.getElementById(name);
      next.style.backgroundColor = "yellow";
    }
  }
  function clearC (i,j){
    for (k=i;k<=j;k++){
      name = "c_"+k;
      next = document.getElementById(name);
      next.style.backgroundColor = "transparent";
      if(k==7){
        name = "c_while";
        next = document.getElementById(name);
        next.style.backgroundColor = "transparent";
      }
    }
  }
  
  function setR(i,new_value){
    name = "r_"+i;
    next = document.getElementById(name);
    if (i==14) {
      next.style.backgroundColor = "rgb(255,63,63)";
    } else {
      next.style.backgroundColor = "yellow";
    }
    next.innerHTML = new_value;
  }
  function clearR (i) {
    name = "r_"+i;
    next = document.getElementById(name);
    next.style.backgroundColor = "transparent";
  }
  function decToHex(decimal){
    var digits = new Array();
    i=0;
    while(decimal>0){
      var rem = decimal%16;
      digits[i]=rem.toString(16).toUpperCase();
      decimal = parseInt(decimal/16);
      i++;
    }
    while(i<=7){
      digits[i]='0';
      i++;
    }
    result = "0x";
    for (i=7;i>=0;i--){
      result += digits[i];
    }
    return result;
  }
  function periodicCall (){
    if (running == true){
      update();
    }
  }
  function toggle(){
    if(running == true){
      document.getElementById("toggle_button").value="run";
      document.getElementById("step_button").value="single step";
      running = false;
    } else {
      document.getElementById("toggle_button").value="pause";
      document.getElementById("step_button").value="-";
      running = true;
    }
  }
  function stepOnce(){
    if (running == false){
      update();
    }
  }
  function reset(){
    running = false;
    document.getElementById("toggle_button").value="run";
    document.getElementById("step_button").value="single step";
    clearC(0,12);
    for (i=0;i<13;i++){
      name = "assembly_"+i;
      previous = document.getElementById(name);
      previous.style.backgroundColor = "transparent";
    }
    document.getElementById("address_2").style.backgroundColor = "transparent";
    document.getElementById("address_10").style.backgroundColor = "transparent";
    for (i=0;i<5;i++){
      name = "r_"+i;
      next = document.getElementById(name);
      next.style.backgroundColor = "transparent";
      next.innerHTML = "0x00000000";
      register[i]=0;
    }
    current = document.getElementById("r_14");
    current.style.backgroundColor = "transparent";
    current.innerHTML = "0x00000000";
    current = document.getElementById("r_15");
    current.style.backgroundColor = "transparent";
    current.innerHTML = "0x00000668";
    counter = 8;
    inloop = false;
  }

// **************** Below are the JS functions to animate the C% flowchart.  Ask Mitch if there are any questions about this.******************

var timestep=0;  // how we keep track of where we are and what to do in "main" flowchart
var innerstepct=0;  //innertimesteps for flashing
var eventstep=0;  // how we keep track of where we are in the event flowchart
var eventct=0;   // inner timestep for flashing in the event flow
var w=null;           // our background worker (delay for flashing)
var z;     // z will contain the value of the "variable" "w" in flowchart (NOT the worker w)
var PA0=0;  //value on PA0
var swAtt = new Array();  //will contain coordinates to open switch again
var swFlag=0;    // 1=switch closed, 0=sw open
var imgsrc=0;    //timeline image to display
var thread=0;    //thread: 0==main, 1==eventA, 2==eventB
var imageredrawflag=0;


/*function startAnimate(){
	if(typeof(Worker)!=="undefined"){  // Web worker support?
	  if(typeof(w)=="undefined"||w==null){
	    w=new Worker("C5_flowchart_worker_MC.js");
	  }
	  switch (thread){
	    case 0:
	      w.onmessage=function (event){
	      step();
	      };
	      break;
     	  
	    case 1:
	      w.onmessage=function (event){
	      softEventA();
	      };
	      break;

	    case 2:
	      w.onmessage=function (event){
	      softEventB();
	      };
	      break;
	  }
	}
	else{  //if not...
	  alert('Your browser will not support this animation');
	  // Sorry! No Web Worker support..
	} 
}
*/

function startAnimate(){
  if(w==null){
    w=setInterval('periodicFlowchart()',250);
  }
}

function periodicFlowchart(){
  switch (thread){
    case 0:
	  step();
	  break;
     	  
    case 1:
      softEventA();
	  break;

	case 2:
	  softEventB();
      break;
      
    case 3:
      EVloop1();
      break;
      
    case 4:
      EVloop2();
      break;      
  }
}

function stopAnimate(){
//  w.terminate();
  clearInterval(w);
  w=null;
}

function step(){
//  img=document.getElementById('timeline');
  switch(timestep){
  
    case 0:
      flashBox("main");
      break;
    
    case 1:
      flashArrow('a1');  
      break;
  
    case 2:
      flashBox('A');
      temp=document.getElementById('PA1in');
	  temp.firstChild.nodeValue="0";        
	  temp=document.getElementById('PA1out');
	  temp.firstChild.nodeValue="0 V";     
//	  img.src="timeline_1.png";
      if(innerstepct==1){
        imgsrc+=1;
        imageredrawflag=1;
      }
      break;

    case 3:
      flashArrow('a2');
      break;

    case 4:
      z=4;
  	  temp=document.getElementById('wval');
	  temp.firstChild.nodeValue="4";    
      temp.parentNode.style.fill="red";
      flashBox('B');
      if(innerstepct==1){
        imgsrc+=1;
        imageredrawflag=1;
      }
//      img.src='timeline_2.png';
      if (innerstepct==0){
        temp.parentNode.style.fill="black";
      }
      break;
    
    case 5:
      flashArrow('a3');
      break;    
    
    case 6:
      flashBoxDouble('C','Event');
      if(innerstepct==1){
        imgsrc+=1;
        imageredrawflag=1;
      }
      if (innerstepct==0){   // remember - timestep has already been incremented
        thread=1;
/*        w.onmessage=function (event){
        softEventA();
        }
*/        
      }
      break;
       
    case 7:
      flashArrow('a4');
      break;    

    case 8:
      if(innerstepct==1){
        z-=1;
  	    temp=document.getElementById('wval');
	    temp.firstChild.nodeValue=z;    
        temp.parentNode.style.fill="red";
      }
      flashBox('D');
      if(innerstepct==1){
        imgsrc+=1;
        imageredrawflag=1;
      }
      if (innerstepct==0){
        temp.parentNode.style.fill="black";
        
      }
      break;

    case 9:
      flashArrow('a5');
      break;    

    case 10:
      flashBox("wcheck");
      break;

    case 11:
      if (z>0){
        temp=document.getElementById('Mlpcond1');
        temp.parentNode.style.fill="red";
        flashArrow('Mloop');
        if (innerstepct==2||innerstepct==0){
          temp.parentNode.style.fill="black";
        }
        if(innerstepct==0){
          timestep=5;
        }
//        if(innerstepct==1){imgsrc-=1;}
      } else{
        timestep+=1;
      }
      break;

    case 12:
      temp=document.getElementById('Mlpcond2');
      temp.parentNode.style.fill="red";
      flashArrow('a6');
      if (innerstepct==2||innerstepct==0){
        temp.parentNode.style.fill="black";
      }
      break;    

    case 13:
      ext=document.getElementById("PA1out");
	  intern=document.getElementById("PA1in");
      ext.firstChild.nodeValue="3.3 V";
      intern.firstChild.nodeValue="1";
      LED=document.getElementById('LED');
      LED.style.fill='red';
      flashBox("E");
      if(innerstepct==1){
        imgsrc+=1;
        imageredrawflag=1;
      }
      break;

    case 14:
      flashArrow('aend');
      if(innerstepct==1){
        imgsrc+=1;
        imageredrawflag=1;
      }
      break;    

    case 15:
      flashArrow('aend');
      break;    

    case 16:
      flashArrow('aend');
      break;    

    case 17:  
      stopAnimate();
      timestep=0;
      innerstepct = 0;
      w=null;
      break;
  
  }
  updatetimeline();
}

function updatetimeline(){
  if(imageredrawflag==1){
    img=document.getElementById('timeline');
    newsrc="https://studio.edx.org/c4x/UTAustinX/UT.6.01x/asset/timeline_"+imgsrc+".png";
    img.src=newsrc;
    imageredrawflag=0;
  }
}

function flashBox(id){
  innerstepct = (innerstepct+1)%5;
  if (innerstepct == 0){
    timestep += 1;
  } else{
    box=document.getElementById(id);
    color=box.style.fill;
//       alert(color);
    if (color == "rgb(255, 255, 255)"||color == "none"){
      box.style.fill = "red";
    }else{
      box.style.fill = "none";
    }
  }
}

function flashBoxDouble(id1,id2){
  innerstepct = (innerstepct+1)%5;
  if (innerstepct == 0){
    timestep += 1;
  } else{
    box=document.getElementById(id1);
    color=box.style.fill;
    if (color == "rgb(255, 255, 255)"||color == "none"){
      box.style.fill = "red";
    }else{
      box.style.fill = "none";
    }
    box=document.getElementById(id2);
    color=box.style.fill;
    if (color == "rgb(255, 255, 255)"||color == "none"){
      box.style.fill = "red";
    }else{
      box.style.fill = "none";
    }
  }
}


function flashArrow(id){
  innerstepct = (innerstepct+1)%3;
  if (innerstepct == 0){
    timestep += 1;
  } else{
    arrow=document.getElementById(id);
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

function softEventA(){
  switch (eventstep){
    case 0:
      EVflashArrow('a9');
      break;      
      
    case 1:
      temp=document.getElementById('nval');
	  temp.firstChild.nodeValue=PA0;    
      temp.parentNode.style.fill="red";
      EVflashBox('G');
      if(eventct==1){
        imgsrc+=1;
        imageredrawflag=1;
      }
      if(eventct==0 && PA0==1){
        imgsrc+=1;
        imageredrawflag=1;
      }
      if (eventct==0){
        temp.parentNode.style.fill="black";
      } 
      break;
    
    case 2:
      EVflashArrow('a10');
      break;      
    
    case 3:
      EVflashBox('n1');
      break;
      
    case 4:
      temp=document.getElementById('nval');
      if (temp.firstChild.nodeValue==0){
//        imgsrc-=1;
        eventct=0;
        eventstep=0;
/*        w.onmessage=function(event){
          EVloop1();//3
        }  
*/        
        thread=3;
      } else{
        eventct=0;
        eventstep=0;
        thread=2;
/*        w.onmessage=function(event){
          softEventB();
        }
*/        
      }
      break;          
  }
  updatetimeline();
}

function softEventB(){
  switch (eventstep){
    case 0:
      temp=document.getElementById('EVlpcond2');
      temp.parentNode.style.fill="red";
      EVflashArrow('a11');
      if (eventct==2||eventct==0){
        temp.parentNode.style.fill="black";
      }
      break;      
      
    case 1:
      temp=document.getElementById('nval');
	  temp.firstChild.nodeValue=PA0;    
      temp.parentNode.style.fill="red";
      EVflashBox('H');
      if(eventct==0 && PA0==0){
        imgsrc+=1;
        imageredrawflag=1;
      }
      if (eventct==0){
        temp.parentNode.style.fill="black";
      } 
      break;
    
    case 2:
      EVflashArrow('a12');
      break;      
    
    case 3:
      EVflashBox('n2');
      break;
      
    case 4:
      temp=document.getElementById('nval');
      if (temp.firstChild.nodeValue==1){
        eventct=0;
        eventstep=0;
//        imgsrc-=1;
/*        w.onmessage=function(event){
          EVloop2();//4
        }
*/        
        thread=4;
      } else{
        eventstep +=1;
      }
      break;      
      
    case 5:
      temp=document.getElementById('EVlpcond4');
      temp.parentNode.style.fill="red";
      EVflashArrow('a13');
      if (eventct==2||eventct==0){
        temp.parentNode.style.fill="black";
      }
      break;      
      
    case 6:
      EVflashBoxDouble('C','return');
      if (eventct==0){   // remember - eventstep has already been incremented
        eventstep=0;
        thread=0;
/*        w.onmessage=function (event){
        step();
        }
*/        
      }
      break;    
  }
  updatetimeline();
}


function EVloop1(){
  switch (eventstep){
    case 0:
      temp=document.getElementById('EVlpcond1');
      temp.parentNode.style.fill="red";
      EVflashArrow('Elp1');
      if (eventct==2||eventct==0){
        temp.parentNode.style.fill="black";
      }
      break;
    
    case 1:
      eventct=0;
      eventstep=0;
      imgsrc-=1;
/*      w.onmessage=function(event){
        softEventA();//1
      }
*/      
      thread=1;
      break;
  }
}

function EVloop2(){
  switch (eventstep){
    case 0:
      temp=document.getElementById('EVlpcond3');
      temp.parentNode.style.fill="red";
      EVflashArrow('Elp2');
      if (eventct==2||eventct==0){
        temp.parentNode.style.fill="black";
      }
      break;
    
    case 1:
      eventct=0;
      eventstep=0;
/*      w.onmessage=function(event){
        softEventB();//2
      }
*/      
      thread=2;
      break;
  }
}

function EVflashArrow(id){
  eventct = (eventct+1)%3;
  if (eventct == 0){
    eventstep += 1;
  } else{
    arrow=document.getElementById(id);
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

function EVflashBox(id){
  eventct = (eventct +1)%5;
  if (eventct == 0){
    eventstep += 1;
  } else{
    box=document.getElementById(id);
    color=box.style.fill;
    if (color == "rgb(255, 255, 255)"||color == "none"){
      box.style.fill = "red";
    }else{
      box.style.fill = "none";
    }
  }
}

function EVflashBoxDouble(id1,id2){
  eventct = (eventct+1)%5;
  if (eventct == 0){
    eventstep += 1;
  } else{
    box=document.getElementById(id1);
    color=box.style.fill;
    if (color == "rgb(255, 255, 255)"||color == "none"){
      box.style.fill = "red";
    }else{
      box.style.fill = "none";
    }
    box=document.getElementById(id2);
    color=box.style.fill;
    if (color == "rgb(255, 255, 255)"||color == "none"){
      box.style.fill = "red";
    }else{
      box.style.fill = "none";
    }
  }
}


function toggleswitch(){
  if (swFlag==0){
  	sw=document.getElementById("switch");
    swAtt[0]=sw.getAttribute("x1");
    swAtt[1]=sw.getAttribute("y1");
    swAtt[2]=sw.getAttribute("x2");
    swAtt[3]=sw.getAttribute("y2");
    swFlag=1;
  }else{
    swFlag=0;
  }
  updateIO();
}

function updateIO(){
	ext=document.getElementById("ext_v");
	intern=document.getElementById("intern_logic");
	sw=document.getElementById("switch");
	up_circ=document.getElementById("up");
	x1=up_circ.getAttribute("cx");
	y1=up_circ.getAttribute("cy");
	low_circ=document.getElementById("low");
	x2=low_circ.getAttribute("cx");
	y2=low_circ.getAttribute("cy");
	
  if (swFlag==1){
    ext.firstChild.nodeValue="3.3 V";
    intern.firstChild.nodeValue="1";
    PA0=1;
//    temp=document.getElementById('nval');
//	temp.firstChild.nodeValue="1";    
    sw.setAttribute("x1",x1);
    sw.setAttribute("y1",y1);
    sw.setAttribute("x2",x2);
    sw.setAttribute("y2",y2);
  } else {
    ext.firstChild.nodeValue="0 V";
    intern.firstChild.nodeValue="0";
//  	temp=document.getElementById('nval');
//	temp.firstChild.nodeValue="0";        
    PA0=0;
    sw.setAttribute("x1",swAtt[0]);
    sw.setAttribute("y1",swAtt[1]);
    sw.setAttribute("x2",swAtt[2]);
    sw.setAttribute("y2",swAtt[3]);
  }
}


