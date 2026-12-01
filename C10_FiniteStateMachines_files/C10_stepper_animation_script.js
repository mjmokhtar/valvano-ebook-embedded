//  C10_stepper_animation_script.js
//  Author: Mitchell Crooks
//  UT-EdX Embedded Systems course
//  created: 10/9/13
//  last edit: 10/25/13
//  
//  This file contains functions to enable an interactive animation of a 
//  stepper motor interface to a microcontroller .



//The global object that holds the necessary variables for this module.
var stepper = {
  paper: null,
  rotor: null,
  stator: null,
  coil: null,
  centerX: 275,
  centerY: 275,
  current_output:null,
  anim_busy: null,
  display_output: null,
  coil_output: null
  };

//This function is only run after the main html page is loaded completely.
//It will draw and initialize the stepper motor animation (and create the stepper object).
//$(function(){
  var START_X = 200;
  var START_Y = 200;   
  var centerX=stepper.centerX;//800;
  var centerY=stepper.centerY;//300;
  var centerX_st=String(stepper.centerX);
  var centerY_st=String(stepper.centerY);
    stepper.coil = new Array;
    stepper.coil_output=new Array;
    stepper.paper = Raphael('raphael_canvas',550,600);  //('raphael_canvas',1200,800);
    stepper.paper.rect(0,0,550,600).attr('fill','none');  //  temporary border for canvas area
    stepper.rotor=stepper.paper.set();
    stepper.rotor.push(
      stepper.paper.rect(centerX-15,centerY-90,30,180),
      stepper.paper.circle(centerX,centerY,5).attr('fill','gray'),
      stepper.paper.text(centerX,centerY-80,'N').attr({'font-size':16,stroke:'red'}),
      stepper.paper.text(centerX,centerY+80,'S').attr({'font-size':16,stroke:'blue'})
  	);
  	// draw coils
  	stepper.coil[0]=stepper.paper.path("M 1.06544 0 L 1.06544,7.90997 C 7.17717,6.92122 13.2889,5.93248 13.2889,10.8762 C 13.2889,15.8199 1.06544,16.8087 1.06544,13.8424 C 1.06544,10.8762 13.2889,11.865 13.2889,16.8087 C 13.2889,21.7524 1.06544,22.7412 1.06544,19.7749 C 1.06544,16.8087 13.2889,17.7974 13.2889,22.7412 C 13.2889,27.6849 1.06544,28.6736 1.06544,25.7074 C 1.06544,22.7412 13.2889,23.7299 13.2889,28.6736 C 13.2889,33.6174 4.12131,32.6286 1.06544,31.6399 L 1.06544,39.5499");
  	//stepper.coil[0].transform('t 915 280');
  	stepper.coil[0].transform('t'+(centerX+115)+' '+(centerY-20));
  	stepper.coil[1]=stepper.paper.path("M 1.06544 0 L 1.06544,7.90997 C 7.17717,6.92122 13.2889,5.93248 13.2889,10.8762 C 13.2889,15.8199 1.06544,16.8087 1.06544,13.8424 C 1.06544,10.8762 13.2889,11.865 13.2889,16.8087 C 13.2889,21.7524 1.06544,22.7412 1.06544,19.7749 C 1.06544,16.8087 13.2889,17.7974 13.2889,22.7412 C 13.2889,27.6849 1.06544,28.6736 1.06544,25.7074 C 1.06544,22.7412 13.2889,23.7299 13.2889,28.6736 C 13.2889,33.6174 4.12131,32.6286 1.06544,31.6399 L 1.06544,39.5499");
  	//stepper.coil[1].transform('t 795 158');
  	stepper.coil[1].transform('t'+(centerX-5)+' '+(centerY-142));
  	stepper.coil[2]=stepper.paper.path("M 1.06544 0 L 1.06544,7.90997 C 7.17717,6.92122 13.2889,5.93248 13.2889,10.8762 C 13.2889,15.8199 1.06544,16.8087 1.06544,13.8424 C 1.06544,10.8762 13.2889,11.865 13.2889,16.8087 C 13.2889,21.7524 1.06544,22.7412 1.06544,19.7749 C 1.06544,16.8087 13.2889,17.7974 13.2889,22.7412 C 13.2889,27.6849 1.06544,28.6736 1.06544,25.7074 C 1.06544,22.7412 13.2889,23.7299 13.2889,28.6736 C 13.2889,33.6174 4.12131,32.6286 1.06544,31.6399 L 1.06544,39.5499");
  	//stepper.coil[2].transform('t 672 282');
  	stepper.coil[2].transform('t'+(centerX-128)+' '+(centerY-18));
  	stepper.coil[3]=stepper.paper.path("M 1.06544 0 L 1.06544,7.90997 C 7.17717,6.92122 13.2889,5.93248 13.2889,10.8762 C 13.2889,15.8199 1.06544,16.8087 1.06544,13.8424 C 1.06544,10.8762 13.2889,11.865 13.2889,16.8087 C 13.2889,21.7524 1.06544,22.7412 1.06544,19.7749 C 1.06544,16.8087 13.2889,17.7974 13.2889,22.7412 C 13.2889,27.6849 1.06544,28.6736 1.06544,25.7074 C 1.06544,22.7412 13.2889,23.7299 13.2889,28.6736 C 13.2889,33.6174 4.12131,32.6286 1.06544,31.6399 L 1.06544,39.5499");
  	//stepper.coil[3].transform('t 795 403');
  	stepper.coil[3].transform('t'+(centerX-5)+' '+(centerY+103));
  	for (var i=0;i<4;i+=1){
      stepper.coil[i].attr('stroke-width','2'); 
  	}
  	//draw individual coil output text
  	stepper.coil_output[0]=stepper.paper.text(centerX,centerY-172,'0').attr({'font-size': 40, 'font-weight': 'bold'});
  	stepper.coil_output[1]=stepper.paper.text(centerX+170,centerY,'0').attr({'font-size': 40, 'font-weight': 'bold'});
  	stepper.coil_output[2]=stepper.paper.text(centerX,centerY+173,'0').attr({'font-size': 40, 'font-weight': 'bold'});
  	stepper.coil_output[3]=stepper.paper.text(centerX-173,(centerY+2),'0').attr({'font-size': 40, 'font-weight': 'bold'});
  	//group stator
  	stepper.stator=stepper.paper.set();
  	stepper.stator.push(
  	  stepper.paper.circle(centerX,centerY,147),
  	  stepper.paper.circle(centerX,centerY,100),  	 
  	  stepper.coil[1],
  	  stepper.coil[2],
  	  stepper.coil[3],
  	  stepper.coil[0],
  	  stepper.coil_output  	  
  	);
  	// text output display
  	stepper.paper.text(centerX,centerY+225,'Output to Motor:').attr({'font-size': 40, 'font-weight': 'bold', });
  	stepper.display_output=stepper.paper.text(centerX,centerY+275,stepper.current_output).attr({'font-size': 40, 'font-weight': 'bold', 'stroke':'orange','fill':'orange'});
  	// wiring
  	//stepper.paper.path("M 796,198 L 500, 198");
  	
  	//
  	stepper.rotor.transform('r 45'+','+centerX_st+','+centerY_st);
  	stepper.current_output=5;
  	//stepper.coil[2].attr('stroke','orange');
  	stepper.anim_busy=0;
  	update_coil_color();
  	//stepper.rotor.transform('');
//});

function update_coil_color(){
  //if(stepper.anim_busy){return;}
  switch(stepper.current_output){
    case 5:
      stepper.coil[0].attr('stroke','blue');
      stepper.coil[1].attr('stroke','blue');
      stepper.coil[2].attr('stroke','red');
      stepper.coil[3].attr('stroke','red');
      stepper.display_output.attr('text','0101');
      stepper.coil_output[0].attr({'stroke': 'blue', 'fill': 'blue','text':'0'});
      stepper.coil_output[1].attr({'stroke': 'blue', 'fill': 'blue','text':'0'});
  	  stepper.coil_output[2].attr({'stroke': 'red', 'fill': 'red','text':'1'});
      stepper.coil_output[3].attr({'stroke': 'red', 'fill': 'red','text':'1'});

      break;
    case 6:
      stepper.coil[0].attr('stroke','blue');
      stepper.coil[1].attr('stroke','red');
      stepper.coil[2].attr('stroke','red');
      stepper.coil[3].attr('stroke','blue');
      stepper.display_output.attr('text','0110');
      stepper.coil_output[0].attr({'stroke': 'red', 'fill': 'red','text':'1'});
      stepper.coil_output[1].attr({'stroke': 'blue', 'fill': 'blue','text':'0'});
  	  stepper.coil_output[2].attr({'stroke': 'blue', 'fill': 'blue','text':'0'});
      stepper.coil_output[3].attr({'stroke': 'red', 'fill': 'red','text':'1'});

      break;
    case 9:
      stepper.coil[0].attr('stroke','red');
      stepper.coil[1].attr('stroke','blue');
      stepper.coil[2].attr('stroke','blue');
      stepper.coil[3].attr('stroke','red');
      stepper.display_output.attr('text','1001');
      stepper.coil_output[0].attr({'stroke': 'blue', 'fill': 'blue','text':'0'});
      stepper.coil_output[1].attr({'stroke': 'red', 'fill': 'red','text':'1'});
  	  stepper.coil_output[2].attr({'stroke': 'red', 'fill': 'red','text':'1'});
      stepper.coil_output[3].attr({'stroke': 'blue', 'fill': 'blue','text':'0'});
      break;
    case 10:
      stepper.coil[0].attr('stroke','red');
      stepper.coil[1].attr('stroke','red');
      stepper.coil[2].attr('stroke','blue');
      stepper.coil[3].attr('stroke','blue');
      stepper.display_output.attr('text','1010');
  	  stepper.coil_output[0].attr({'stroke': 'red', 'fill': 'red','text':'1'});
      stepper.coil_output[1].attr({'stroke': 'red', 'fill': 'red','text':'1'});  
      stepper.coil_output[2].attr({'stroke': 'blue', 'fill': 'blue','text':'0'});
      stepper.coil_output[3].attr({'stroke': 'blue', 'fill': 'blue','text':'0'});
      break;
  }
}


function CW(){
  //alert('here!');
  if(stepper.anim_busy){return;}
  stepper.anim_busy=1;
  switch(stepper.current_output){
    case 5:
      stepper.current_output=6;
      break;
    case 6:
      stepper.current_output=10;
      break;
    case 9:
      stepper.current_output=5;
      break;
    case 10:
      stepper.current_output=9;
      break;
    
  }
  var centerX=String(stepper.centerX);
  var centerY=String(stepper.centerY);

  
  trotor=new Array();
  var fade=Raphael.animation({'opacity':0},150);
  for (var i=0;i<6;i+=1){
    trotor[i]=stepper.rotor.clone().transform('...r'+String(15*i)+','+centerX+','+centerY);
    trotor[i].animate(fade.delay(25*i));
  }
  // TODO: remove trotor!!
  
  var anim=Raphael.animation({transform: '...r90,'+centerX+','+centerY},250,'elastic',clear_anim);//({transform: '...r90,800,300'},250)
  stepper.rotor=stepper.rotor.animate(anim);
/*  for (var i=0;i<6;i+=1){
  setTimeout(function () {
          trotor[i]=stepper.rotor.clone().transform('...r'+String(15*i)+','+centerX+','+centerY);
          trotor[i].animate(fade);
        },25*i); 
  }
*/
  //trotor[1].animate(fade);
  //stepper.rotor.transform('');
  for (i=0;i<trotor.length;i+=1){
    trotor[i].remove;
  }
  update_coil_color();
}

function CCW(){
  if(stepper.anim_busy){return;}
  stepper.anim_busy=1;
  switch(stepper.current_output){
    case 5:
      stepper.current_output=9;
      break;
    case 6:
      stepper.current_output=5;
      break;
    case 9:
      stepper.current_output=10;
      break;
    case 10:
      stepper.current_output=6;
      break;
    
  }
  var centerX=String(stepper.centerX);
  var centerY=String(stepper.centerY);
  
  trotor=new Array();
  var fade=Raphael.animation({'opacity':0},50);
  for (var i=0;i<6;i+=1){
    trotor[i]=stepper.rotor.clone().transform('...r'+String(-15*i)+','+centerX+','+centerY);
    trotor[i].animate(fade.delay(25*i));
  }
  
  var anim=Raphael.animation({transform: '...r-90,'+centerX+','+centerY},250,'elastic',clear_anim);//({transform: '...r-90,800,300'},250);
  stepper.rotor.animate(anim);
  //stepper.rotor.transform('');
  for (i=0;i<trotor.length;i+=1){
    trotor[i].remove;
  }
  update_coil_color();
}

function clear_anim(){
  stepper.anim_busy=0;
}
