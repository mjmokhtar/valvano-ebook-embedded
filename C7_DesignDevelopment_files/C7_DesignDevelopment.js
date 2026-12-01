var if_then_flasher_counter = 0;
  var if_then_flasher_running = false;
  var if_then_controller_running = false;
  var if_then_controller_counter = 1;
  var if_then_flasher_index_shape = 0;
  var if_then_flasher_index_arrow = 0;
  var if_then_interval = setInterval(if_then_flasher, 300);
  var if_then_interval2 = setInterval(if_then_controller, 2000);
  var if_then_a=3;
  var if_then_b=5;
  
  function if_then_controller () {
    if (if_then_controller_running == true){
      if (if_then_controller_counter == 3){
        if_then_setCode(3);
        if_then_clearCode(2);
        if (if_then_a<if_then_b){
          if_then_setFlash (3,3);
        } else {
          if_then_setFlash (3,6);
          if_then_controller_counter++;
        }
      } else if (if_then_controller_counter<=5) {
        if_then_setCode(if_then_controller_counter);
        if (if_then_controller_counter>1){
          if_then_clearCode(if_then_controller_counter-1);
        }
        if(if_then_controller_counter==2){
          if_then_output("Starting the construct ...<br/>");
        }
        if(if_then_controller_counter==4){
          if_then_output("a is less than b<br/>");
        }
        if(if_then_controller_counter==5){
          if_then_output("Ending the construct ...<br/>");
          if_then_clearCode(if_then_controller_counter-2);
        }
        if_then_setFlash (if_then_controller_counter,if_then_controller_counter);
      } else {
        if_then_clearCode(5);
        if_then_controller_running = false;
        if_then_controller_counter = 0;
        document.getElementById("if_then_run_button").value="run";
      }
      if_then_controller_counter++;
    }
  }
      
      
  function if_then_flasher (){
    if(if_then_flasher_running==true){
      switch (if_then_flasher_counter){
        case 0: case 2:
          var shape=document.getElementById("shape_if_then_"+if_then_flasher_index_shape);
          shape.style.fill = "red";
          break;
        case 1: case 3:
          var shape=document.getElementById("shape_if_then_"+if_then_flasher_index_shape);
          shape.style.fill = "none";
          break;
        case 4:
          var arrow = document.getElementById("arrow_if_then_"+if_then_flasher_index_arrow);
          arrow.children[0].style.stroke="red";
          arrow.children[1].style.stroke="red";
          arrow.children[1].style.fill="red";
          break;
        case 5:
          var arrow = document.getElementById("arrow_if_then_"+if_then_flasher_index_arrow);
          arrow.children[0].style.stroke="black";
          arrow.children[1].style.stroke="black";
          arrow.children[1].style.fill="black";
          break;
        case 6:
          if_then_flasher_running = false;
      }
      if_then_flasher_counter ++;
    }
  }
  function if_then_setFlash  (index_shape,index_arrow){
    if_then_flasher_running = true;
    if_then_flasher_counter = 0;
    if_then_flasher_index_shape = index_shape;
    if_then_flasher_index_arrow = index_arrow;
  }
  
  function if_then_play(){
    if (if_then_controller_running == false){
      document.getElementById("if_then_output_field").innerHTML = "";
      input1 = document.getElementById("if_then_input_a").value;
      input2 = document.getElementById("if_then_input_b").value;
      if (isNumber(input1) && isNumber(input2)){
        if_then_a = parseInt(input1);
        if_then_b = parseInt(input2);
        if_then_controller_running = true;
        document.getElementById("if_then_run_button").value="";
      } else {
        alert("Please only enter integers as variable values");
      }
    }
  }
  function if_then_setCode(i){
    name = "if_then_c_"+i;
    next = document.getElementById(name);
    next.style.backgroundColor = "yellow";
  }
  function if_then_clearCode(j){
    name = "if_then_c_"+j;
    previous = document.getElementById(name);
    previous.style.backgroundColor = "transparent";
  }
  function if_then_output(newString){
    field = document.getElementById("if_then_output_field");
    var result = field.innerHTML;
    result += newString;
    field.innerHTML = result;
  }
    var if_else_flasher_counter = 0;
  var if_else_flasher_running = false;
  var if_else_controller_running = false;
  var if_else_controller_counter = 1;
  var if_else_flasher_index_shape = 0;
  var if_else_flasher_index_arrow = 0;
  var if_else_interval = setInterval(if_else_flasher, 300);
  var if_else_interval2 = setInterval(if_else_controller, 2000);
  var if_else_a=3;
  var if_else_b=5;
  
  function if_else_controller () {
    if (if_else_controller_running == true){
      if (if_else_controller_counter == 3){
        if_else_setCode(3);
        if_else_clearCode(2);
        if (if_else_a<if_else_b){
          if_else_setFlash (3,31);
        } else {
          if_else_setFlash (3,32);
          if_else_controller_counter++;
        }
      } else if (if_else_controller_counter<=6) {
        if_else_setCode(if_else_controller_counter);
        if (if_else_controller_counter>1){
          if_else_clearCode(if_else_controller_counter-1);
        }
        if_else_setFlash (if_else_controller_counter,if_else_controller_counter);
        if(if_else_controller_counter==2){
          if_else_output("Starting the construct ...<br/>");
        } else if(if_else_controller_counter==4){
          if_else_output("a is less than b<br/>");
          if_else_controller_counter++;
        } else if(if_else_controller_counter==5){
          if_else_output("a is not less than b<br/>");
          if_else_clearCode(if_else_controller_counter-2);
        } else if(if_else_controller_counter==6){
          if_else_clearCode(if_else_controller_counter-2);
          if_else_output("Ending the construct ...<br/>");
        }
      } else {
        if_else_clearCode(6);
        if_else_controller_running = false;
        if_else_controller_counter = 0;
        document.getElementById("if_else_run_button").value="run";
      }
      if_else_controller_counter++;
    }
  }
      
      
  function if_else_flasher (){
    if(if_else_flasher_running==true){
      switch (if_else_flasher_counter){
        case 0: case 2:
          var shape=document.getElementById("shape_if_else_"+if_else_flasher_index_shape);
          shape.style.fill = "red";
          break;
        case 1: case 3:
          var shape=document.getElementById("shape_if_else_"+if_else_flasher_index_shape);
          shape.style.fill = "none";
          break;
        case 4:
          var arrow = document.getElementById("arrow_if_else_"+if_else_flasher_index_arrow);
          arrow.children[0].style.stroke="red";
          arrow.children[1].style.stroke="red";
          arrow.children[1].style.fill="red";
          if(if_else_flasher_index_arrow==31 || if_else_flasher_index_arrow==32){
            arrow.children[2].children[0].style.fill="red";
          }
          break;
        case 5:
          var arrow = document.getElementById("arrow_if_else_"+if_else_flasher_index_arrow);
          arrow.children[0].style.stroke="black";
          arrow.children[1].style.stroke="black";
          arrow.children[1].style.fill="black";
          if(if_else_flasher_index_arrow==31 || if_else_flasher_index_arrow==32){
            arrow.children[2].children[0].style.fill="black";
          }
          break;
        case 6:
          if_else_flasher_running = false;
      }
      if_else_flasher_counter ++;
    }
  }
  function if_else_setFlash  (index_shape,index_arrow){
    if_else_flasher_running = true;
    if_else_flasher_counter = 0;
    if_else_flasher_index_shape = index_shape;
    if_else_flasher_index_arrow = index_arrow;
  }
  
  function if_else_play(){
    if (if_else_controller_running == false){
      document.getElementById("if_else_output_field").innerHTML = "";
      input1 = document.getElementById("if_else_input_a").value;
      input2 = document.getElementById("if_else_input_b").value;
      if (isNumber(input1) && isNumber(input2)){
        if_else_a = parseInt(input1);
        if_else_b = parseInt(input2);
        if (if_else_a > 0x0FFFFFFFF || if_else_b>0x0FFFFFFFF){
          alert("The number(s) are too large! Long variables can have a maximum of 32 bits.");
          return ;
        }
        if_else_controller_running = true;
        document.getElementById("if_else_run_button").value="";
      } else {
        alert("Please only enter integers as variable values");
      }
    }
  }
  function if_else_setCode(i){
    name = "if_else_c_"+i;
    next = document.getElementById(name);
    next.style.backgroundColor = "yellow";
  }
  function if_else_clearCode(j){
    name = "if_else_c_"+j;
    previous = document.getElementById(name);
    previous.style.backgroundColor = "transparent";
  }
  function if_else_output(newString){
    field = document.getElementById("if_else_output_field");
    var result = field.innerHTML;
    result += newString;
    field.innerHTML = result;
  }

  var while_flasher_counter = 0;
  var while_flasher_running = false;
  var while_controller_running = false;
  var while_controller_counter = 1;
  var while_flasher_index_shape = 0;
  var while_flasher_index_arrow = 0;
  var while_interval = setInterval(while_flasher, 300);
  var while_interval2 = setInterval(while_controller, 2000);
  var while_a=3;
  
  function while_controller () {
    if (while_controller_running == true){
      if (while_controller_counter == 3){
        while_setCode(3);
        while_clearCode(2);
        while_clearCode(5);
        if (while_a>0){
          while_setFlash (3,3);
        } else {
          while_setFlash (3,7);
          while_controller_counter=5;
        }
      } else if (while_controller_counter<=6) {
        while_setFlash (while_controller_counter,while_controller_counter);
        while_setCode(while_controller_counter);
        if (while_controller_counter>1){
          while_clearCode(while_controller_counter-1);
        }
        if(while_controller_counter==2){
          while_output("Starting the construct ...,a = "+while_a+"<br/>");
        } else if(while_controller_counter==4){
          while_a = parseInt(while_a/10);
        } else if(while_controller_counter==5){
          while_output("current a = "+while_a+"<br/>");
          while_controller_counter=2;
        } else if(while_controller_counter==6){
          while_output("Ending the construct ...<br/>");
          while_clearCode(3);
        }
      } else {
        while_clearCode(6);
        while_controller_running = false;
        while_controller_counter = 0;
        document.getElementById("while_run_button").value="run";
      }
      while_controller_counter++;
    }
  }
      
      
  function while_flasher (){
    if(while_flasher_running==true){
      switch (while_flasher_counter){
        case 0: case 2:
          var shape=document.getElementById("shape_while_"+while_flasher_index_shape);
          shape.style.fill = "red";
          break;
        case 1: case 3:
          var shape=document.getElementById("shape_while_"+while_flasher_index_shape);
          shape.style.fill = "none";
          break;
        case 4:
          var arrow = document.getElementById("arrow_while_"+while_flasher_index_arrow);
          arrow.children[0].style.stroke="red";
          arrow.children[1].style.stroke="red";
          arrow.children[1].style.fill="red";
          break;
        case 5:
          var arrow = document.getElementById("arrow_while_"+while_flasher_index_arrow);
          arrow.children[0].style.stroke="black";
          arrow.children[1].style.stroke="black";
          arrow.children[1].style.fill="black";
          break;
        case 6:
          while_flasher_running = false;
      }
      while_flasher_counter ++;
    }
  }
  function while_setFlash  (index_shape,index_arrow){
    while_flasher_running = true;
    while_flasher_counter = 0;
    while_flasher_index_shape = index_shape;
    while_flasher_index_arrow = index_arrow;
  }
  
  function while_play(){
    if (while_controller_running == false){
      document.getElementById("while_output_field").innerHTML = "";
      input1 = document.getElementById("while_input_a").value;
      if (isNumber(input1)){
        while_a = parseInt(input1);
        while_controller_running = true;
        document.getElementById("while_run_button").value="";
      } else {
        alert("Please only enter a positive integer less than 100000 as input.");
      }
    }
  }
  function while_setCode(i){
    name = "while_c_"+i;
    next = document.getElementById(name);
    next.style.backgroundColor = "yellow";
  }
  function while_clearCode(j){
    name = "while_c_"+j;
    previous = document.getElementById(name);
    previous.style.backgroundColor = "transparent";
  }
  function while_output(newString){
    field = document.getElementById("while_output_field");
    var result = field.innerHTML;
    result += newString;
    field.innerHTML = result;
  }
  
    var do_while_flasher_counter = 0;
  var do_while_flasher_running = false;
  var do_while_controller_running = false;
  var do_while_controller_counter = 1;
  var do_while_flasher_index_shape = 0;
  var do_while_flasher_index_arrow = 0;
  var do_while_interval = setInterval(do_while_flasher, 300);
  var do_while_interval2 = setInterval(do_while_controller, 2000);
  var do_while_a=3;
  
  function do_while_controller () {
    if (do_while_controller_running == true){
      if (do_while_controller_counter == 5){
        do_while_setCode(5);
        do_while_clearCode(4);
        if (do_while_a>0){
          do_while_setFlash (5,7);
          do_while_controller_counter=2;
        } else {
          do_while_setFlash (5,5);
        }
      } else if (do_while_controller_counter<=6) {
        do_while_setFlash (do_while_controller_counter,do_while_controller_counter);
        do_while_setCode(do_while_controller_counter);
        if (do_while_controller_counter>1){
          do_while_clearCode(do_while_controller_counter-1);
        }
        if(do_while_controller_counter==2){
          do_while_output("Starting the loop ...,a = "+do_while_a+"<br/>");
        } else if(do_while_controller_counter==3){
          do_while_a = parseInt(do_while_a/10);
          do_while_clearCode(5);
        } else if(do_while_controller_counter==4){
          do_while_output("current a = "+do_while_a+"<br/>");
        } else if(do_while_controller_counter==6){
          do_while_output("Ending the loop ...<br/>");
        }
      } else {
        do_while_clearCode(6);
        do_while_controller_running = false;
        do_while_controller_counter = 0;
        document.getElementById("do_while_run_button").value="run";
      }
      do_while_controller_counter++;
    }
  }
      
      
  function do_while_flasher (){
    if(do_while_flasher_running==true){
      switch (do_while_flasher_counter){
        case 0: case 2:
          var shape=document.getElementById("shape_do_while_"+do_while_flasher_index_shape);
          shape.style.fill = "red";
          break;
        case 1: case 3:
          var shape=document.getElementById("shape_do_while_"+do_while_flasher_index_shape);
          shape.style.fill = "none";
          break;
        case 4:
          var arrow = document.getElementById("arrow_do_while_"+do_while_flasher_index_arrow);
          arrow.children[0].style.stroke="red";
          arrow.children[1].style.stroke="red";
          arrow.children[1].style.fill="red";
          if(do_while_flasher_index_arrow==5 || do_while_flasher_index_arrow==7){
            arrow.children[2].children[0].style.fill="red";
          }
          break;
        case 5:
          var arrow = document.getElementById("arrow_do_while_"+do_while_flasher_index_arrow);
          arrow.children[0].style.stroke="black";
          arrow.children[1].style.stroke="black";
          arrow.children[1].style.fill="black";
          if(do_while_flasher_index_arrow==5 || do_while_flasher_index_arrow==7){
            arrow.children[2].children[0].style.fill="black";
          }
          break;
        case 6:
          do_while_flasher_running = false;
      }
      do_while_flasher_counter ++;
    }
  }
  function do_while_setFlash  (index_shape,index_arrow){
    do_while_flasher_running = true;
    do_while_flasher_counter = 0;
    do_while_flasher_index_shape = index_shape;
    do_while_flasher_index_arrow = index_arrow;
  }
  
  function do_while_play(){
    if (do_while_controller_running == false){
      document.getElementById("do_while_output_field").innerHTML = "";
      input1 = document.getElementById("do_while_input_a").value;
      if (isNumber(input1)){
        do_while_a = parseInt(input1);
        if (do_while_a >= 100000){
          alert("The number is too large! For this program, assume that the maximum limit is 99999.");
          return ;
        }
        do_while_controller_running = true;
        document.getElementById("do_while_run_button").value="";
      } else {
        alert("Please only enter a positive integer less than 100000 as input.");
      }
    }
  }
  function do_while_setCode(i){
    name = "do_while_c_"+i;
    next = document.getElementById(name);
    next.style.backgroundColor = "yellow";
  }
  function do_while_clearCode(j){
    name = "do_while_c_"+j;
    previous = document.getElementById(name);
    previous.style.backgroundColor = "transparent";
  }
  function do_while_output(newString){
    field = document.getElementById("do_while_output_field");
    var result = field.innerHTML;
    result += newString;
    field.innerHTML = result;
  }

  var for_flasher_counter = 0;
  var for_flasher_running = false;
  var for_controller_running = false;
  var for_controller_counter = 1;
  var for_flasher_index_shape = 0;
  var for_flasher_index_arrow = 0;
  var for_interval = setInterval(for_flasher, 300);
  var for_interval2 = setInterval(for_controller, 2000);
  var for_a;
  var for_i;
  
  function for_controller () {
    if (for_controller_running == true){
      if (for_controller_counter == 4){
        for_setCode(4);
        for_clearCode(3);
        for_clearCode(6);
        if (for_i<for_a){
          for_setFlash (4,4);
        } else {
          for_setFlash (4,8);
          for_controller_counter=6;
        }
      } else if (for_controller_counter<=7) {
        for_setFlash (for_controller_counter,for_controller_counter);
        for_setCode(for_controller_counter);
        if (for_controller_counter>1){
          for_clearCode(for_controller_counter-1);
        }
        if(for_controller_counter==2){
          for_output("Starting the construct ...<br/>");
        } else if(for_controller_counter==3){
          for_i = 0;
        } else if(for_controller_counter==5){
          for_output("current i = "+for_i+"<br/>");
        } else if(for_controller_counter==6){
          for_i ++;
          for_controller_counter=3;
        } else if(for_controller_counter==7){
          for_output("Ending the construct ...<br/>");
          for_clearCode(4);
        }
      } else {
        for_clearCode(7);
        for_controller_running = false;
        for_controller_counter = 0;
        document.getElementById("for_run_button").value="run";
      }
      for_controller_counter++;
    }
  }
      
      
  function for_flasher (){
    if(for_flasher_running==true){
      switch (for_flasher_counter){
        case 0: case 2:
          var shape=document.getElementById("shape_for_"+for_flasher_index_shape);
          shape.style.fill = "red";
          break;
        case 1: case 3:
          var shape=document.getElementById("shape_for_"+for_flasher_index_shape);
          shape.style.fill = "none";
          break;
        case 4:
          var arrow = document.getElementById("arrow_for_"+for_flasher_index_arrow);
          arrow.children[0].style.stroke="red";
          arrow.children[1].style.stroke="red";
          arrow.children[1].style.fill="red";
          if(for_flasher_index_arrow==4 || for_flasher_index_arrow==8){
            arrow.children[2].children[0].style.fill="red";
          }
          break;
        case 5:
          var arrow = document.getElementById("arrow_for_"+for_flasher_index_arrow);
          arrow.children[0].style.stroke="black";
          arrow.children[1].style.stroke="black";
          arrow.children[1].style.fill="black";
          if(for_flasher_index_arrow==4 || for_flasher_index_arrow==8){
            arrow.children[2].children[0].style.fill="black";
          }
          break;
        case 6:
          for_flasher_running = false;
      }
      for_flasher_counter ++;
    }
  }
  function for_setFlash  (index_shape,index_arrow){
    for_flasher_running = true;
    for_flasher_counter = 0;
    for_flasher_index_shape = index_shape;
    for_flasher_index_arrow = index_arrow;
  }
  
  function for_play(){
    if (for_controller_running == false){
      document.getElementById("for_output_field").innerHTML = "";
      input1 = document.getElementById("for_input_a").value;
      if (isNumber(input1)){
        for_a = parseInt(input1);
        if (for_a>5){
          alert("choose an integer less than 6 for variable a.");
          return ; 
        }
        for_controller_running = true;
        document.getElementById("for_run_button").value="";
      } else {
        alert("Please only enter a positive integer less than 100000 as input.");
      }
    }
  }
  function for_setCode(i){
    name = "for_c_"+i;
    next = document.getElementById(name);
    next.style.backgroundColor = "yellow";
  }
  function for_clearCode(j){
    name = "for_c_"+j;
    previous = document.getElementById(name);
    previous.style.backgroundColor = "transparent";
  }
  function for_output(newString){
    field = document.getElementById("for_output_field");
    var result = field.innerHTML;
    result += newString;
    field.innerHTML = result;
  }
  function isNumber(input){
    if(input.length==0){
      return false;
    }
    for (i=0;i<input.length;i++){
      if(input[i]<'0' || input[i]>'9'){
        return false;
      }
    }
    return true;
  }


  var paper ; 
  var flow1; 
  var flow2;
  var flow3; 
  var shadow1;
  var shadow2;
  var shadow3;
  var box1;
  var box2;
  var box3;
  var box4;
  var counter;
  
 $(function(){
  paper = Raphael("raphael_canvas",800,600); 
  
  flow1 = paper.image("https://studio.edx.org/c4x/UTAustinX/UT.6.01x/asset/c7-flow_1.png",10,10,90,192); 
  //flow1 = paper.image("flow_1.png",10,60,0,0);

  flow2 = paper.image("https://studio.edx.org/c4x/UTAustinX/UT.6.01x/asset/c7-flow_2.png",180,70,0,0);
  //flow2 = paper.image("flow_2.png",180,10,185,313);
  flow3 = paper.image("https://studio.edx.org/c4x/UTAustinX/UT.6.01x/asset/C7-flow_3.png",440,130,0,0); 
  //flow3 = paper.image("flow_3.png",440,10,261,523); 
  //shadow1 = paper.image("shadow.png",30,70,40,80);  
  
  shadow1 = paper.path ("M83,125L83,180 L175,300L175,125Z");
  shadow1.attr({fill: "#bbb", stroke: "none", opacity: "0"});  
  shadow1.transform("t-50,-50s0.1");
  shadow2 = paper.path ("M340,225L340,300 L435,540L435,275Z");
  shadow2.attr({fill: "#bbb", stroke: "none", opacity: "0"});  
  shadow2.transform("t-45,-100s0.1");
  shadow3 = paper.path ("M325,35L325,82 L550,150 L550,30Z");
  shadow3.attr({fill: "#bbb", stroke: "none", opacity: "0"});  
  shadow3.transform("t-100,-35s0.1");
  
  box1= paper.rect(175,130,180,170);
  box1.attr({opacity: "0", "stroke-dasharray": "- ","stroke-width": "3", stroke: "red"});
  box2= paper.rect(175,225,165,75);
  box2.attr({opacity: "0","stroke-dasharray": "- ","stroke-width": "3", stroke: "green"});
  box3= paper.rect(435,275,260,265);
  box3.attr({opacity: "0","stroke-dasharray": "- ","stroke-width": "3", stroke: "red"});
  box4= paper.rect(550,30,145,120);
  box4.attr({opacity: "0","stroke-dasharray": "- ","stroke-width": "3", stroke: "red"});

  counter=0;
  
  });
  
  function firstFlowChart(){
  
    if (counter == 0) {
	  var anim = Raphael.animation({transform: "s1", opacity:"0.5"},500);
	  shadow1.animate(anim);
	  anim = Raphael.animation({y: "10", height:"313", width: "185",opacity:"1"},300);
	  flow2.animate(anim.delay(500));
	  anim = Raphael.animation({opacity: "1"},2000);
	  box1.animate(anim.delay(500));
	  counter++;
	  document.getElementById("expand_button").style.left = "250px";
	} else if (counter == 1) {
	  anim = Raphael.animation({opacity: "1"},1500);
	  box2.animate(anim);
	  anim = Raphael.animation({transform: "s1", opacity:"0.5"},500);
	  shadow2.animate(anim.delay(1500));
	  shadow3.animate(anim.delay(1500));
	  anim = Raphael.animation({y: "10", height:"523", width: "261",opacity:"1"},300);
	  flow3.animate(anim.delay(2000));
	  anim = Raphael.animation({opacity: "1"},2000);
	  box3.animate(anim.delay(2000));
	  box4.animate(anim.delay(2000));
	  counter++;
      my_button = document.getElementById("expand_button");
      //alert(my_button.value);
      my_button.style.display = "none";

	}
  }

