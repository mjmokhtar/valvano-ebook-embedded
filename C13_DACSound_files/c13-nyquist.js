//nyquist.js
//The javascript file which creates two graphs showing the effect of Nyquist Theorem and Valvano Postulate in sampling a signal
//The html page including this page should include jQuery and Raphael libraries before running this script.
//Author: Siavash Zangeneh (siavash.zangeneh@utexas.edu)
//Last Edist: 09/15/2013

//The global object that holds the necessary variables for this module.
var nyquist = {
  paper: null,
  myrect: null,
  plot_graph_static: null,
  update_graph: null,
  graph_holder: null,
  update_freq: null
  };

//This function is only run after the main html page is loaded completely.
//It will plot all the static graphes and will update the dynamic graph once.
$(function(){
  with(nyquist){
    paper = Raphael("nyquist_graph_parent");
    paper.setViewBox(0,0,800,500,1);
    //paper.rect(0,0,800,500).attr('fill','yellow');
    plot_graph_static(100,40,2);
    paper.text(100,280,"The sum of signals f, g, and h will produce an analog signal. \nNote how nyquist theorem can be"+
    " observed for each component of the final waveform.").attr({'font-size': 14,'text-anchor': 'start'});
    plot_graph_static(100,320,1);
    update_freq('nyquist_slider_freq','nyquist_slider_prec','nyquist_freq_field','nyquist_prec_field');
  }
  
  var svg = document.querySelector("svg");
  svg.removeAttribute("width");
  svg.removeAttribute("height");
 // alert(nyquist.str);
});


//Call the function to create the static graphs
//1st and 2nd variables are x and y of the starting position of the graph. (Upper left corner)
//3rd variable determines the type. Type 1 is the final function along with its respective digital version. (sampled)
//Type 2 is the graph showing indivual elements that form the final function
nyquist.plot_graph_static= function (x,y,type){

  temp_path = ['M',x,y];
  temp_path += "l-4,10 l4,-10 l4,10 l-4,-10 l0,150 l350,0 l-10,4 l10,-4 l-10,-4";
  nyquist.paper.path(temp_path).attr({stroke: "black",'stroke-width': 2});
  if (type == 2) {
    temp_path = ['M',x,y+150];
    temp_path += "l0,60";
    nyquist.paper.path(temp_path).attr({stroke: "black",'stroke-width': 2});
  }
   
  if(type == 1){
    for (i=0;i<6;i++){
      nyquist.paper.path (['M',x-5,y+30+(i*20),'l',10,0]);
      nyquist.paper.text(x-20,y+30+(i*20),3-(i*0.5));
    }
  }
  if(type == 2){
    for (i=0;i<9;i++){
      nyquist.paper.path (['M',x-5,y+30+(i*20),'l',10,0]);
      nyquist.paper.text(x-20,y+30+(i*20),3-(i*0.5));
    }
  }

  for (i=0;i<8;i++){
    nyquist.paper.path (['M',x+40+(i*40),y+145,'l',0,10]);
    nyquist.paper.text(x+40+(i*40),y+160,(i+1)*10);
  }
  
  nyquist.paper.text(x,y-10,"v (V)");
  nyquist.paper.text(x+370,y+150,"t (mS)");
  
  if (type == 2){
    temp_path = ['M',x,y+150];
    for (i=0;i<80;i++){
      t= i/1000;
      v= Math.sin(100*Math.PI*t);
      t= x+(4*i);
      v = (y+150)-(v*40);
      temp_path.push('L',t,v);
    }
    nyquist.paper.path(temp_path).attr({stroke: "darkcyan",'stroke-width': 2});
    temp_path = ['M',x,y+150];
    for (i=0;i<320;i++){
      t= i/4000;
      v= Math.cos(400*Math.PI*t)/2;
      t= x+(i);
      v = (y+150)-(v*40);
      temp_path.push('L',t,v);
    }
    nyquist.paper.path(temp_path).attr({stroke: "Coral",'stroke-width': 2});
    temp_path = ['M',x,y+90];
    temp_path.push('l',320,0);
    nyquist.paper.path(temp_path).attr({stroke: "purple",'stroke-width': 2});
    
    nyquist.paper.path(['M',x+370,y+50,'l',50,0]).attr({stroke: "purple",'stroke-width': 2});
    nyquist.paper.text(x+430,y+50,"f(t) = 1.5 V").attr({fill: "purple",'font-size': 14,'text-anchor': 'start'});
    nyquist.paper.path(['M',x+370,y+80,'l',50,0]).attr({stroke: "Coral",'stroke-width': 2});
    nyquist.paper.text(x+430,y+80,"g(t) = 0.5 * cos(2*pi*200t) V").attr({fill: "Coral",'font-size': 14,'text-anchor': 'start'});
    nyquist.paper.path(['M',x+370,y+110,'l',50,0]).attr({stroke: "darkcyan",'stroke-width': 2});
    nyquist.paper.text(x+430,y+110,"h(t) = sin(2*pi*50t) V").attr({fill: "darkcyan",'font-size': 14,'text-anchor': 'start'});
  }
  
  if (type == 1){
    temp_path = ['M',x,y+70];
    for (i=0;i<320;i++){
      t=i/4000;
      v = 1.5 + Math.cos(400*Math.PI*t)/2 + Math.sin(100*Math.PI*t);
      t= x+(i);
      v = (y+150)-(v*40);
      temp_path.push('L',t,v);
    }
    nyquist.paper.path(temp_path).attr({stroke: "blue",'stroke-width': 2});
    
    nyquist.paper.path(['M',x+370,y+50,'l',50,0]).attr({stroke: "blue",'stroke-width': 2});
    nyquist.paper.text(x+430,y+50,"analog signal = f(t) + g(t) + h(t) V").attr({fill: "blue",'font-size': 14,'text-anchor': 'start'});
    nyquist.paper.path(['M',x+370,y+80,'l',50,0]).attr({stroke: "red",'stroke-width': 2});
    nyquist.paper.text(x+430,y+80,"sampled digital signal").attr({fill: "red",'font-size': 14,'text-anchor': 'start'});
  }
}

//This function will update/create the sampled function on the time graph type 1. 
//1st and 2nd variables are x and y of the starting position of the graph. (Upper left corner)
//3rd variable is sampling frequency in Hz.
nyquist.update_graph = function (x,y,freq,bits){
  period = 1/freq;
  temp_path = ['M',x,y+70];
  t=0;
  prev_y=y+70;
  do{
    v = 1.5 + Math.cos(400*Math.PI*t)/2 + Math.sin(100*Math.PI*t);
    new_x = (t*4000)+x;
    
    precision = Math.pow(2,bits);
    accuracy = 3/(precision-1);    
    v = (v+0.5*accuracy)-((v+0.5*accuracy)%accuracy);
    
    new_y = (y+150)-(v*40);
    temp_path.push('L',new_x,prev_y);
    temp_path.push('L',new_x,new_y);
    prev_y = new_y;
    t+= period;
  }while(t<=0.080);
  temp_path.push('L',x+320,prev_y);
  if(nyquist.graph_holder){
    nyquist.graph_holder.remove();
  }
  
  nyquist.graph_holder = nyquist.paper.path(temp_path).attr({stroke: "red",'stroke-width': 2});
 
}

//This function gets the value of a slider and update the sampling frequency and shows the outout in an html span field
//1st variable is the id of the slider for the logarithmic input of frequency
//2nd variable is the id of the slider for the number of bits
//3rd variable is the id of the output span field
//Note: the frequency slider should provide a value between 0 and 50 for a range of frequency between 25 and 4000 Hz.
//Note: any other input type will work if its value is betwen 0 and 50.
nyquist.update_freq = function (slider1,slider2,field1,field2){
  freq_array = [25,50,75,100,150,200,250,300,400,500,600,800,1000,1500,2000,3000,4000];
  input1 = document.getElementById(slider1).value;
  input2 = document.getElementById(slider2).value;
  //freq = Math.floor(Math.exp(0.1687*input1)+25);
  //freq = freq - (freq%5);
  freq = freq_array[input1];
  document.getElementById(field1).innerHTML = freq;
  document.getElementById(field2).innerHTML = input2;
  nyquist.update_graph(100,320,freq,input2);
}
