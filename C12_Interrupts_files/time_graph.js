//time_graph.js
//Author: Siavash Zangeneh (siavash.zangeneh@utexas.edu)
//Last Edit: 9/20/2013
//This file can be used to generate a real-time graph of different types using vector graphs. Follow the API to learn the correct usage.
/*****




*****/
 
function time_graph (parent_id,parameters){
  
  var myinterval;
  var running = false;
  var START_X = 100;
  var START_Y = 10;   
  var height;
  var width;
  var number_of_graphs;
  var types=[1,0];
  var update_period;
  var num_hor_divisions;
  var graph_counter = new Array();
  var graph_begin = new Array();
  var status_graph_rect_holder = new Array();
  var graph_text_holder = new Array();
  var logic_graph_path_holder = new Array();
  var data_holder = new Array();
  var fill_with = new Array();
  var paper; 
  var boundaries;  
  var delta_time;
  var peak_to_peak;

  if (parameters.height){
    height = parameters.height;
  } else {
    height = 200;
  }
  if (parameters.width){
    width = parameters.width;
  } else {
    width = 600;
  }

  if (parameters.number){
    number_of_graphs = parameters.number;
  } else {
    number_of_graphs = 2;
  }

  if (parameters.types){
    for (i=0;i<parameters.types.length;i++){
      types[i] = parameters.types[i];
    }
  }
  if (parameters.period) {
    update_period= parameters.period; 
  } else {
    update_period = 200;
  }
  if (parameters.duration) {
    num_hor_divisions = parameters.duration*1000/update_period;
  } else {
    num_hor_divisions = 50;
  }

  paper = Raphael(parent_id,width+START_X,height+START_Y); 
  boundaries = paper.path(['M',START_X,START_Y,'l',0,height, 'l', width,0]);  
  delta_time = width/num_hor_divisions;
  peak_to_peak = height/(2*number_of_graphs+1);

  if (parameters.names) {
    for (i=0;i<parameters.names.length;i++){
      paper.text(START_X-40,(2*i+1.5)*peak_to_peak+START_Y,parameters.names[i]).attr("font-size","14");
    }
    while (i<number_of_graphs){
      paper.text(START_X-40,(2*i+1.5)*peak_to_peak+START_Y,"blank").attr("font-size","14");
      i++;
    }
  }

  for (i=0; i<number_of_graphs; i++ ) {
    if (types[i] == undefined){
      types[i] = 0;
    }
    if (types[i]==0){
      if (fill_with[i]== undefined){
        fill_with[i]= ' ';
      }
      graph_begin[i] = 0;
      graph_counter[i] = 0;
      status_graph_rect_holder[i] = new Array();
      graph_text_holder[i] = new Array();
      data_holder[i] = new Array();
    } else if (types[i]==1 || types[i]==2) {
      if (fill_with[i]== undefined){
        fill_with[i]= 0;
      }
      data_holder[i] = new Array();
      graph_text_holder[i] = new Array();
      data_holder[i][0] = 0;
      graph_begin[i] = 0;
      graph_counter[i] = 0;
    }
  }    
  boundaries.attr({"stroke-width": "5"}); 
  
 
  this.play = function () {
    if (running == false) {
      myinterval = setInterval(updateGraphs,update_period);
    }
    running = true;
  };

  this.pause = function () {
    if (running == true) {
      clearInterval(myinterval);
    }
    running = false;
  }
      
  this.set_newvalues = function (parameters){
    for (i=0;i<number_of_graphs;i++){
      if (parameters[i]){
        if (types[i] == 0){
          fill_with[i] = parameters[i];
        } else if (types[i] == 1 || types[i] == 2) {
          if (parameters[i] == 0){
            fill_with[i] = 0;
          } else {
            fill_with[i] = 1;
          }
        }    
      }
    }
  }

  this.reset = function (){
    this.pause();
    for (i=0;i<number_of_graphs;i++){
      graph_counter[i]=0;
      if (types[i] == 0){
        for (j=0;j<num_hor_divisions;j++){ 
          if(status_graph_rect_holder[i][j]){
            status_graph_rect_holder[i][j].remove();
            status_graph_rect_holder[i][j] = null;
          }
          if(graph_text_holder[i][j]){
            graph_text_holder[i][j].remove();
            graph_text_holder[i][j] = null;
          }
        }
      } 
      else if (types[i] == 1||types[i]==2){                    //modified - 10/9/13 - MC - begin modifications
        for (j=0;j<num_hor_divisions;j++){ //added               
          if (logic_graph_path_holder[i]){
            logic_graph_path_holder[i].remove();
            logic_graph_path_holder[i] = null;
          }
          if(graph_text_holder[i][j]){  //added
            graph_text_holder[i][j].remove();
            graph_text_holder[i][j] = null;
          }
        }  //added
      }
/*      else if (types[i] == 1){
        if (logic_graph_path_holder[i]){
          logic_graph_path_holder[i].remove();
          logic_graph_path_holder[i] = null;
        }
      }                                                        //end modifications
*/      data_holder[i] = [];
    }
  }
  
  function assignColor(object,character){
    if (object){
      switch (character){
      case 'A':
        object.attr('fill','blue');
        break;
      case 'B':
        object.attr('fill','green');
        break;
      case 'C':
        object.attr('fill','yellow');
        break;
      case 'D':
        object.attr('fill','purple');
        break;
      }
    }
  }
  function updateGraphs(){
    var i;
    for (i=0;i<number_of_graphs;i++){
      if (types[i]==0){ 
        updateStatusGraph(i);
      } else if (types[i]==1) {
        updateLogicGraph(i,0);
      } else if (types[i]==2) {
        updateLogicGraph(i,1);
      }
    }
  }
  function generateSingleLogicGraph(graph_index,labels){
    temp_path_array = new Array();
    if (labels.length == 2){
      if (graph_text_holder[graph_index][0]){
          graph_text_holder[graph_index][0].remove();
      }
    }
    temp_y_holder = START_Y+((2*graph_index+1)*peak_to_peak);
    if (data_holder[graph_index][0]==0) {
      temp_y_holder += peak_to_peak;
      if (labels.length == 2){
        graph_text_holder[graph_index][0] = paper.text(START_X+4*delta_time,START_Y+((2*graph_index+1.5)*peak_to_peak),labels[1]);        
      }
    } else {
      if (labels.length == 2){
        graph_text_holder[graph_index][0] = paper.text(START_X+4*delta_time,START_Y+((2*graph_index+1.5)*peak_to_peak),labels[0]);
      }
    }
    temp_path_array.push('M',START_X,temp_y_holder,'l',delta_time,0);
    for (i=1;i<data_holder[graph_index].length;i++){
      if (graph_text_holder[graph_index][i]){
        graph_text_holder[graph_index][i].remove();
      }
      if (data_holder[graph_index][i] == data_holder[graph_index][i-1]){
        temp_path_array.push('l',delta_time,0);
      } else {
        if (data_holder[graph_index][i]== 0) {
          temp_path_array.push('l',0,peak_to_peak);
          if (labels.length == 2){
            graph_text_holder[graph_index][i] = paper.text(START_X+((i+4)*delta_time),START_Y+((2*graph_index+1.5)*peak_to_peak),labels[1]);
          }
        } else {
          temp_path_array.push('l',0,-peak_to_peak);
          if (labels.length == 2){
            graph_text_holder[graph_index][i] = paper.text(START_X+((i+4)*delta_time),START_Y+((2*graph_index+1.5)*peak_to_peak),labels[0]);
          }
        }
        temp_path_array.push('l',delta_time,0);
      }
    }
    if (graph_counter[graph_index]!=0) {
      logic_graph_path_holder[graph_index].remove();
    }
    logic_graph_path_holder[graph_index] = paper.path(temp_path_array);
  }
  
  function updateLogicGraph(graph_index,type) {
    if(graph_counter[graph_index]<num_hor_divisions){
    //This part is executed before the graph reaches the right limit
      data_holder[graph_index][graph_counter[graph_index]] = fill_with[graph_index];
      if (type == 1){
        generateSingleLogicGraph(graph_index,["full","empty"]);
      } else {
        generateSingleLogicGraph(graph_index,[]);
      } 
      graph_counter[graph_index]++;
    } else {
      //This part is executed after the graph reaches the right limit
      data_holder[graph_index].splice(0,1);
      data_holder[graph_index].push(fill_with[graph_index]);
      if (type == 1){
        generateSingleLogicGraph(graph_index,["full","empty"]);
      } else {
        generateSingleLogicGraph(graph_index,[]);
      }     
    }
  }
  
  function generateNewSingleStatus(graph_index,position){
    if (fill_with[graph_index] == ' '){
      data_holder[graph_index][position] = fill_with[graph_index];
    } else {
      if (position == 0){
        status_graph_rect_holder[graph_index][position] = paper.rect(START_X+(position*delta_time),START_Y+((2*graph_index+1)*peak_to_peak),delta_time,peak_to_peak);
        graph_text_holder[graph_index][position] = paper.text(START_X+((position+0.5)*delta_time),START_Y+((2*graph_index+1.5)*peak_to_peak),fill_with[graph_index]);
        graph_text_holder[graph_index][position].attr({"font-size":"15"});
        data_holder[graph_index][position] = fill_with[graph_index];
        assignColor (status_graph_rect_holder[graph_index][position],fill_with[graph_index]);
      } else {
        if (data_holder[graph_index][position-1] == fill_with[graph_index]){
          for (i=0;!status_graph_rect_holder[graph_index][position-i];i++);          
          status_graph_rect_holder[graph_index][position-i].remove();
          status_graph_rect_holder[graph_index][position-i] = paper.rect(START_X+((position-i)*delta_time),START_Y+((2*graph_index+1)*peak_to_peak),(i+1)*delta_time,peak_to_peak).toBack();
          data_holder[graph_index][position] = fill_with[graph_index];
          assignColor (status_graph_rect_holder[graph_index][position-i],fill_with[graph_index]);
        } else {
          status_graph_rect_holder[graph_index][position] = paper.rect(START_X+(position*delta_time),START_Y+((2*graph_index+1)*peak_to_peak),delta_time,peak_to_peak).toBack();
          graph_text_holder[graph_index][position] = paper.text(START_X+((position+2)*delta_time),START_Y+((2*graph_index+1.5)*peak_to_peak),fill_with[graph_index]);
          graph_text_holder[graph_index][position].attr({"font-size":"15"});
          data_holder[graph_index][position] = fill_with[graph_index];
          assignColor (status_graph_rect_holder[graph_index][position],fill_with[graph_index]);
        }
      }
    }
  }
  
  function removeFirstParameterStatusGraph(graph_index){
    if (data_holder[graph_index][0] != ' ') {
      if (data_holder[graph_index][0] == data_holder[graph_index][1]){
        temp_obj = status_graph_rect_holder[graph_index][1]=status_graph_rect_holder[graph_index][0];
        temp_x = (START_X+delta_time);
        temp_obj.attr('x', temp_x.toString());
        temp_width = temp_obj.attr("width")-delta_time;
        temp_obj.attr('width', temp_width.toString());
        temp_obj = graph_text_holder[graph_index][1]=graph_text_holder[graph_index][0];
        temp_x += (delta_time/2);
        temp_obj.attr('x', temp_x.toString());      
      } else {
        if (status_graph_rect_holder[graph_index][0]) {
          status_graph_rect_holder[graph_index][0].remove();
        }
        if (graph_text_holder[graph_index][0]) {
          graph_text_holder[graph_index][0].remove();
        }
      }
    }
    data_holder[graph_index].splice(0,1);
    status_graph_rect_holder[graph_index].splice(0,1);
    graph_text_holder[graph_index].splice(0,1);
  }
  function shiftLeftStatusGraph (graph_index){
    current_rect_x=START_X;
    current_text_x= START_X+(2*delta_time);
    for (i=0;i<num_hor_divisions-1;i++){ 
      if (status_graph_rect_holder[graph_index][i]) {
        status_graph_rect_holder[graph_index][i].attr('x',current_rect_x.toString());
      }
      if (graph_text_holder[graph_index][i]) {
        graph_text_holder[graph_index][i].attr('x',current_text_x.toString());
      }
      current_rect_x += delta_time;
      current_text_x += delta_time;
    }   
  }
  function updateStatusGraph(graph_index){
    if(graph_counter[graph_index]<num_hor_divisions){
    //This part is executed before the graph reaches the right limit
      generateNewSingleStatus(graph_index,graph_counter[graph_index]);
      graph_counter[graph_index]++;
    } else {
    //This part is executed after the graph reaches the right limit     
      removeFirstParameterStatusGraph(graph_index);
      shiftLeftStatusGraph(graph_index);
      generateNewSingleStatus(graph_index,num_hor_divisions-1);
    }
  }
}  
  
