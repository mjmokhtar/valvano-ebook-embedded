var dac = {
  STARTX: 50,
  STARTY: 20,
  WIDTH: 550,
  bits: 6,
  prev_bits: 0,
  path: null,
  points: null,
  lines: null,
  labels: null,
  step: null,
  interval: null,
  update: null,
};

$(function (){
  dac.paper = Raphael("dac_canvas",850,400);
  temp_path = ['M',dac.STARTX,dac.STARTY];
  temp_path += "l3,5 l-3,-5 l-3,5 l3,-5 l0,350 l600,0 l-5,-3 l5,3 l-5,3 l5,-3";
  dac.paper.path(temp_path).attr({'stroke-width': 2});
  temp_y = dac.STARTY+50;
  temp_v = 3;
  for (i=0;i<6;i++){
    dac.paper.path(['M',dac.STARTX-5,temp_y,'l',10,0]);
    dac.paper.text(dac.STARTX-15,temp_y,temp_v.toFixed(1));
    temp_y += 50;
    temp_v -= 0.5;
  }
  dac.paper.path(['M',dac.STARTX,dac.STARTY+350,'l',580,-330]).attr({stroke: 'blue'});
  dac.paper.path(['M',dac.STARTX, dac.STARTY+345,'l',0,10]);
  dac.paper.text(dac.STARTX,dac.STARTY+360,0);
  dac.paper.circle(dac.STARTX,dac.STARTY+350,3).attr({stroke: 'none', fill: 'red'});
  
  dac.paper.path("M770,120 l80,0").attr({stroke: 'blue'});
  dac.paper.path("M770,170 l80,0").attr({stroke: 'red'});
  
  dac.paper.text(700,120,'target signal').attr({fill: 'blue', 'font-size': '16'});
  dac.paper.text(700,170,'digital DAC output').attr({fill: 'red', 'font-size': '16'});
    
  dac.points = new Array();
  dac.lines = new Array();
  dac.labels = new Array();
  document.getElementById('dac_slider').value = 0;
  dac.interval = setInterval(function(){
  dac.update('dac_slider','dac_bits');
  },200);
});

dac.update = function (slider,field){
  dac.bits = document.getElementById(slider).value;
  document.getElementById(field).innerHTML = dac.bits;
  if (dac.bits == dac.prev_bits){
    return;
  } else {
    dac.prev_bits = dac.bits;
    precision = Math.pow(2,dac.bits);
    for (i=1;i<dac.lines.length;i++){
      dac.lines[i].remove();
      dac.labels[i].remove();
    }
    for (i=1;i<dac.points.length;i++){
      dac.points[i].remove();
    }
    if(dac.step){
      dac.step.remove();
    }
    dac.labels = [];
    dac.lines = [];
    dac.points = [];
    temp_path =['M',dac.STARTX,dac.STARTY+350];
    if (precision<17){
      for (i=1;i<precision;i++){
        dac.lines[i] = dac.paper.path(['M',dac.STARTX+(i*(580/(precision-1))),dac.STARTY+345,'l',0,10]);
        dac.labels[i] = dac.paper.text(dac.STARTX+(i*(580/(precision-1))),dac.STARTY+360,i);
        dac.points[i] = dac.paper.circle(dac.STARTX+(i*(580/(precision-1))),dac.STARTY+350-(i/(precision-1)*330),3).attr({stroke: 'none', fill: 'purple'});
        temp_path.push('l',580/(precision-1)/2,0,'l',0,-330/(precision-1),'l',580/(precision-1)/2,0);
      }
    } else {
      for (i=1;i<=15;i++){
        dac.lines[i] = dac.paper.path(['M',dac.STARTX+((precision/16*i)/(precision-1)*580),dac.STARTY+345,'l',0,10]);
        dac.labels[i] = dac.paper.text(dac.STARTX+((precision/16*i)/(precision-1)*580),dac.STARTY+360,precision/16*i);
      }
      dac.lines[i] = dac.paper.path(['M',dac.STARTX+((precision/16*i-1)/(precision-1)*580),dac.STARTY+345,'l',0,10]);
      dac.labels[i] = dac.paper.text(dac.STARTX+((precision/16*i-1)/(precision-1)*580),dac.STARTY+360,precision/16*i-1);

      for (i=1;i<precision;i++){
        dac.points[i] = dac.paper.circle(dac.STARTX+(i/(precision-1)*580),dac.STARTY+350-(i/(precision-1)*330),3).attr({stroke: 'none', fill: 'purple'});
        temp_path.push('l',580/(precision-1)/2,0,'l',0,-330/(precision-1),'l',580/(precision-1)/2,0);
      }
    }
    dac.step = dac.paper.path(temp_path).attr({stroke: 'red', 'stroke-width': 3});
  }
}
