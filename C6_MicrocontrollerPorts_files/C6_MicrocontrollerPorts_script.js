// filename: C6_MicrocontrollerPorts_script.js
// Mitchell Crooks
// 7/29/13 Created
// Last Modified 8/8/13
// UTx Embedded Systems MOOC


var swAtt = new Array();
var swFlag= new Array;    // [0]==> 1=switch1 closed, 0=sw1 open, [1]==>1=switch2 closed, 0=sw2 open


function initializeArr(){
  swAtt[1]= new Array();
  swAtt[2]= new Array();
  swFlag[0]=0;  //switches initilally open
  swFlag[1]=0;
}


//  Write user entered data to the virtual Data register, and update the hard-wired virtual LEDs
//  input to bits 0 and 4 are ignored as these bits are hard wired to the switches
function writeDataR(){
  input=document.getElementById('writedata');
  data=input.value;
//  alert(data);
  if (data.length != 5){
    alert('Please enter a five digit binary number only.');
    input.value = '';
    return;
  }
  if (!isBinary(data)){
    alert('Please enter a five digit binary number only.');
    input.value ='';
    return;
  }
  dataR=document.getElementById('dataR').getSVGDocument();
  for (var i=1;i<data.length-1;i+=1){
    bf=dataR.getElementById('bf'+(4-i));
    bf.firstChild.nodeValue=data[i];
  }
  updateLEDs(dataR);

}

// Check every character of a string to determine if it is binary (only ones and zeros)
// input: word - a string of characters
// return true if binary
// return false if not binary
function isBinary(word){
  if (word==''){
    return false;
  }
  for (var i=0;i<word.length;i+=1){
    if(word[i] != 0 && word[i] != 1){
      return false;
    }
  }
  return true;
}

// update LED status (on/off) - run when bits 1-3 change in data register
// 
function updateLEDs(dataR){
  for (var i=1;i<4;i+=1){
    LED=document.getElementById('port_svg').getSVGDocument().getElementById('LED'+(4-i));
    internL=document.getElementById('port_svg').getSVGDocument().getElementById('PF'+(4-i)+'l');
    extV=document.getElementById('port_svg').getSVGDocument().getElementById('PF'+(4-i)+'v');
    bf=dataR.getElementById('bf'+(4-i));
    if (bf.firstChild.nodeValue == 1){
      switch (i){
        case 1:
          LED.style.fill='green';
          break;
        
        case 2:
          LED.style.fill='blue';
          break;

        case 3:
          LED.style.fill='red';
          break;
      }
//      LED.style.fill='green';
      extV.firstChild.nodeValue ='3.3 V';
      internL.firstChild.nodeValue='1';
    } else{
      LED.style.fill='white';
      extV.firstChild.nodeValue='0 V';
      internL.firstChild.nodeValue='0';
    }
  }
}


function clickhandle(){
  alert ('hi 2');
}

// Closes or opens switches on port diagram
function toggleswitch(swnum){
  if (swFlag[swnum-1]==0){    // if switch is open, save coordinates
  	sw=document.getElementById('port_svg').getSVGDocument().getElementById("sw"+swnum);
    swAtt[swnum][0]=sw.getAttribute("x1");
    swAtt[swnum][1]=sw.getAttribute("y1");
    swAtt[swnum][2]=sw.getAttribute("x2");
    swAtt[swnum][3]=sw.getAttribute("y2");
    swFlag[swnum-1]=1;   //set to draw switch in closed position
  }else{        //switch is closed
    swFlag[swnum-1]=0;  //set to draw switch in open position
  }
  updateSwitch(swnum);
}

function updateSwitch(swnum){
    var port;
    switch(swnum){
      case 1:
        port=4;
        break;
        
      case 2:
        port=0;
        break
    }
	ext=document.getElementById('port_svg').getSVGDocument().getElementById("PF"+port+"v");
	intern=document.getElementById('port_svg').getSVGDocument().getElementById("PF"+port+"l");
  	sw=document.getElementById('port_svg').getSVGDocument().getElementById("sw"+swnum);
	up_circ=document.getElementById('port_svg').getSVGDocument().getElementById("sw"+swnum+"up");
	x1=up_circ.getAttribute("cx");
	y1=up_circ.getAttribute("cy");
	low_circ=document.getElementById('port_svg').getSVGDocument().getElementById("sw"+swnum+"down");
	x2=low_circ.getAttribute("cx");
	y2=low_circ.getAttribute("cy");
    bf=document.getElementById('dataR').getSVGDocument().getElementById('bf'+port);  //get correct bitfield
	
  if (swFlag[swnum-1]==1){
    ext.firstChild.nodeValue="0 V";
    intern.firstChild.nodeValue="0";
	bf.firstChild.nodeValue="0";    
    sw.setAttribute("x1",x1);
    sw.setAttribute("y1",y1);
    sw.setAttribute("x2",x2);
    sw.setAttribute("y2",y2);
  } else {
    ext.firstChild.nodeValue="3.3 V";
    intern.firstChild.nodeValue="1";
   	bf.firstChild.nodeValue="1";    
    sw.setAttribute("x1",swAtt[swnum][0]);
    sw.setAttribute("y1",swAtt[swnum][1]);
    sw.setAttribute("x2",swAtt[swnum][2]);
    sw.setAttribute("y2",swAtt[swnum][3]);
  }
}

