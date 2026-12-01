
var nyquist2 = {
  STARTX: 50,
  STARTY: 20,
  current: 100,
  counter: 1,
  paper: null,
  data: null,
  analog_path: null,
  analog_object: null,
  digital_path: null,
  digital_object: null,
  current_text: null,
  interval: null,
  periodic_call: null,
  update: null
};

nyquist2.periodic_call  = function(){
  temp_change = nyquist2.analog_path[2] - nyquist2.current - nyquist2.STARTY;
  nyquist2.analog_path.splice(-3,3);
  nyquist2.analog_path.splice(0,3,'M',nyquist2.STARTX,nyquist2.STARTY+parseInt(nyquist2.current),'l',2,temp_change);
  nyquist2.analog_object.attr('path',nyquist2.analog_path);
  nyquist2.digital_path[1] += 2;
  if (nyquist2.counter == 20){
    nyquist2.counter = 0;
    temp_change = nyquist2.digital_path[2] - nyquist2.current - nyquist2.STARTY;
    nyquist2.digital_path.splice(-3,3);
    nyquist2.digital_path.splice(0,3,'M',nyquist2.STARTX,nyquist2.STARTY+parseInt(nyquist2.current),'l',40,temp_change);
  }
  nyquist2.counter ++;
  nyquist2.digital_object.attr('path',nyquist2.digital_path);
  //alert("here");
}

$(function (){
  nyquist2.paper = Raphael("nyquist2_canvas",600,250);
  with (nyquist2) {
    analog_path=['M',STARTX,STARTY+100];
    digital_path=['M',STARTX,STARTY+100];
    data = new Array();
    data[0] = 100;
  }
  for (i=1;i<300;i++){
    nyquist2.data[i] = 100;
    nyquist2.analog_path.push('l',2,0);
    if((i%20) == 0){
      nyquist2.digital_path.push('l',40,0);
    }
  }
  with (nyquist2) {
    analog_object = paper.path(analog_path).attr({'stroke': 'blue', 'stroke-width': 2});
    digital_object = paper.path(digital_path).attr({'stroke': 'red', 'stroke-width': 4});
    current_text = paper.text(10,current+STARTY,current);

    paper.path("M50,20 l3,5 l-3,-5 l-3,5 l3,-5 l0,200 l550,0 l-5,-3 l5,3 l-5,3 l5,-3").attr({'stroke-width': 2});
    paper.text(STARTX/2+5,STARTY-10,"200").attr({'font-size': 16});
    paper.text(STARTX/2+5,STARTY+210,"0").attr({'font-size': 16});
    interval = setInterval(periodic_call,50);
  }
});

nyquist2.update = function (){
  nyquist2.current = document.getElementById("nyquist2_slider").value;
  nyquist2.current_text.attr({y:(parseInt(nyquist2.current) + parseInt(nyquist2.STARTY)), text: (200-nyquist2.current)});
}