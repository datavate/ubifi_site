// JavaScript Document




$(document).ready(function(){
	$("#goLeft").click(function(){
		var step=$("#input_hidden_activate").val();
		if(step<4){
		step = parseInt(step) + 1;
		
	
		$(".paging_desc_item").not("#descs_"+step).hide();
		$("#descs_"+step).show();
		
		$("#spans_"+step).css("color","#FF0000");
		$(".span_steps").not("#spans_"+step).css("color","#5D5D5D");
		
	    $(".step_number_updates").not("#step_number_update_"+step).hide();
		$("#step_number_update_"+step).show();
		
		$("#input_hidden_activate").val(step);
		
		$(".list_innerContainter").animate({left:'-='+137});
	}
	if(step == 4){
		$('#goLeft').attr('src','https://www.ooredoo.qa/web/wp-content/uploads/2022/01/next_inactive_arrow.png');
	}else{
		$('#goLeft').attr('src','https://www.ooredoo.qa/web/wp-content/uploads/2022/01/next_previos_ooredoo.png');
	}
	if(step != 1){
		$('#goRight').attr('src','https://www.ooredoo.qa/web/wp-content/uploads/2022/01/previous_icons_ooredoo.png');
	}
	});
	
	
		//tab1 mobile 2
	$("#goLeft2").click(function(){
		var step=$("#input_hidden_activate2").val();
		if(step<5){
		step = parseInt(step) + 1
		
				
	
		$(".paging_desc_item2").not("#descs2_"+step).hide();
		$("#descs2_"+step).show();
		
		$("#spans2_"+step).css("color","#FF0000");
		$(".span_steps2").not("#spans2_"+step).css("color","#5D5D5D");
		
		$(".step_number_updates2").not("#step_number_update2_"+step).hide();
		$("#step_number_update2_"+step).show()
		
		$("#step_number_update2").html(step);
		
		$("#input_hidden_activate2").val(step);
		
		$(".list_innerContainter2").animate({left:'-='+137});
		

	}
	if(step == 5){
		$('#goLeft2').attr('src','https://www.ooredoo.qa/web/wp-content/uploads/2022/01/next_inactive_arrow.png');
	}else{
		$('#goLeft2').attr('src','https://www.ooredoo.qa/web/wp-content/uploads/2022/01/next_previos_ooredoo.png');
	}
	if(step != 1){
		$('#goRight2').attr('src','https://www.ooredoo.qa/web/wp-content/uploads/2022/01/previous_icons_ooredoo.png');
	}	
	});
	
		
	
		//tab1 mobile 3
	$("#goLeft3").click(function(){
		var step=$("#input_hidden_activate3").val();
		if(step<7){
		step = parseInt(step) + 1
		
				
	
		$(".paging_desc_item3").not("#descs3_"+step).hide();
		$("#descs3_"+step).show();
		
		$("#spans3_"+step).css("color","#FF0000");
		$(".span_steps3").not("#spans3_"+step).css("color","#5D5D5D");
		
		$(".step_number_updates3").not("#step_number_update3_"+step).hide();
		$("#step_number_update3_"+step).show()
		
		$("#step_number_update3").html(step);
		
		$("#input_hidden_activate3").val(step);
		
		$(".list_innerContainter3").animate({left:'-='+137});
		

	}
	if(step == 7){
		$('#goLeft3').attr('src','https://www.ooredoo.qa/web/wp-content/uploads/2022/01/next_inactive_arrow.png');
	}else{
		$('#goLeft3').attr('src','https://www.ooredoo.qa/web/wp-content/uploads/2022/01/next_previos_ooredoo.png');
	}
	if(step != 1){
		$('#goRight3').attr('src','https://www.ooredoo.qa/web/wp-content/uploads/2022/01/previous_icons_ooredoo.png');
	}
		
	});
	
	
	$("#goLeft4").click(function(){
		var step=$("#input_hidden_activate4").val();
		if(step<9){
		step = parseInt(step) + 1
		
				
	
		$(".paging_desc_item4").not("#descs4_"+step).hide();
		$("#descs4_"+step).show();
		
		$("#spans4_"+step).css("color","#FF0000");
		$(".span_steps4").not("#spans4_"+step).css("color","#5D5D5D");
		
	    $(".step_number_updates4").not("#step_number_update4_"+step).hide();
		$("#step_number_update4_"+step).show();
		
		$("#input_hidden_activate4").val(step);
		
		$(".list_innerContainter4").animate({left:'-='+336});
		

	}
	
	if(step == 9){
		$('#goLeft4').attr('src','https://www.ooredoo.qa/web/wp-content/uploads/2022/01/next_inactive_arrow.png');
	}else{
		$('#goLeft4').attr('src','https://www.ooredoo.qa/web/wp-content/uploads/2022/01/next_previos_ooredoo.png');
	}
	if(step != 1){
		$('#goRight4').attr('src','https://www.ooredoo.qa/web/wp-content/uploads/2022/01/previous_icons_ooredoo.png');
	}
	});
	
	$("#goLeft5").click(function(){
		var step=$("#input_hidden_activate5").val();
		if(step<5){
		step = parseInt(step) + 1
		
				
	
		$(".paging_desc_item5").not("#descs5_"+step).hide();
		$("#descs5_"+step).show();
		
		$("#spans5_"+step).css("color","#FF0000");
		$(".span_steps5").not("#spans5_"+step).css("color","#5D5D5D");
		
	    $(".step_number_updates5").not("#step_number_update5_"+step).hide();
		$("#step_number_update5_"+step).show();
		
		$("#input_hidden_activate5").val(step);
		
		$(".list_innerContainter5").animate({left:'-='+137});
		

	}
	if(step == 5){
		$('#goLeft5').attr('src','https://www.ooredoo.qa/web/wp-content/uploads/2022/01/next_inactive_arrow.png');
	}else{
		$('#goLeft5').attr('src','https://www.ooredoo.qa/web/wp-content/uploads/2022/01/next_previos_ooredoo.png');
	}
	if(step != 1){
		$('#goRight5').attr('src','https://www.ooredoo.qa/web/wp-content/uploads/2022/01/previous_icons_ooredoo.png');
	}
	});
	$("#goLeft6").click(function(){
		var step=$("#input_hidden_activate6").val();
		if(step<3){
		step = parseInt(step) + 1
		
				
	
		$(".paging_desc_item6").not("#descs6_"+step).hide();
		$("#descs6_"+step).show();
		
		$("#spans6_"+step).css("color","#FF0000");
		$(".span_steps6").not("#spans6_"+step).css("color","#5D5D5D");
		
	    $(".step_number_updates6").not("#step_number_update6_"+step).hide();
		$("#step_number_update6_"+step).show();
		
		$("#input_hidden_activate6").val(step);
		
		$(".list_innerContainter6").animate({left:'-='+137});
		

	}
	if(step == 3){
		$('#goLeft6').attr('src','https://www.ooredoo.qa/web/wp-content/uploads/2022/01/next_inactive_arrow.png');
	}else{
		$('#goLeft6').attr('src','https://www.ooredoo.qa/web/wp-content/uploads/2022/01/next_previos_ooredoo.png');
	}
	if(step != 1){
		$('#goRight6').attr('src','https://www.ooredoo.qa/web/wp-content/uploads/2022/01/previous_icons_ooredoo.png');
	}
	
	});
	$("#goLeft7").click(function(){
		var step=$("#input_hidden_activate7").val();
		if(step<3){
		step = parseInt(step) + 1
		
				
	
		$(".paging_desc_item7").not("#descs7_"+step).hide();
		$("#descs7_"+step).show();
		
		$("#spans7_"+step).css("color","#FF0000");
		$(".span_steps7").not("#spans7_"+step).css("color","#5D5D5D");
		
	    $(".step_number_updates7").not("#step_number_update7_"+step).hide();
		$("#step_number_update7_"+step).show();
		
		$("#input_hidden_activate7").val(step);
		
		$(".list_innerContainter7").animate({left:'-='+137});
		

	}
	if(step == 3){
		$('#goLeft7').attr('src','https://www.ooredoo.qa/web/wp-content/uploads/2022/01/next_inactive_arrow.png');
	}else{
		$('#goLeft7').attr('src','https://www.ooredoo.qa/web/wp-content/uploads/2022/01/next_previos_ooredoo.png');
	}
	if(step != 1){
		$('#goRight7').attr('src','https://www.ooredoo.qa/web/wp-content/uploads/2022/01/previous_icons_ooredoo.png');
	}
	});
	
	$("#goLeft8").click(function(){
		var step=$("#input_hidden_activate8").val();
		if(step<4){
		step = parseInt(step) + 1
		
				
	
		$(".paging_desc_item8").not("#descs8_"+step).hide();
		$("#descs8_"+step).show();
		
		$("#spans8_"+step).css("color","#FF0000");
		$(".span_steps8").not("#spans8_"+step).css("color","#5D5D5D");
		
	    $(".step_number_updates8").not("#step_number_update8_"+step).hide();
		$("#step_number_update8_"+step).show();
		
		$("#input_hidden_activate8").val(step);
		
		$(".list_innerContainter8").animate({left:'-='+137});
		

	}
	if(step == 4){
		$('#goLeft8').attr('src','https://www.ooredoo.qa/web/wp-content/uploads/2022/01/next_inactive_arrow.png');
	}else{
		$('#goLeft8').attr('src','https://www.ooredoo.qa/web/wp-content/uploads/2022/01/next_previos_ooredoo.png');
	}
	if(step != 1){
		$('#goRight8').attr('src','https://www.ooredoo.qa/web/wp-content/uploads/2022/01/previous_icons_ooredoo.png');
	}
	});
	
	//tab1 mobile 1
	$("#goRight").click(function(){
		var step=$("#input_hidden_activate").val();
		if(step>1){

		step = parseInt(step) - 1;
		
		$(".paging_desc_item").not("#descs_"+step).hide();
		$("#descs_"+step).show();
		
		$("#spans_"+step).css("color","#FF0000");
		$(".span_steps").not("#spans_"+step).css("color","#5D5D5D");
		
		$(".step_number_updates").not("#step_number_update_"+step).hide();
		$("#step_number_update_"+step).show();
		
		$("#step_number_update").html(step);
		$("#input_hidden_activate").val(step);
		$(".list_innerContainter").animate({left:'+='+137});

	
	}
		
	if(step == 9){
		$('#goLeft').attr('src','https://www.ooredoo.qa/web/wp-content/uploads/2022/01/next_inactive_arrow.png');
	}else{
		$('#goLeft').attr('src','https://www.ooredoo.qa/web/wp-content/uploads/2022/01/next_previos_ooredoo.png');
	}
	if(step == 1){
		$('#goRight').attr('src','https://www.ooredoo.qa/web/wp-content/uploads/2022/01/prev_inactive_arrow.png');
	}else{
		$('#goRight').attr('src','https://www.ooredoo.qa/web/wp-content/uploads/2022/01/previous_icons_ooredoo.png');
	}
	});
	
	
	//tab1 mobile 2
	$("#goRight2").click(function(){
		var step=$("#input_hidden_activate2").val();
		if(step>1){

		step = parseInt(step) - 1;
		
		$(".paging_desc_item2").not("#descs2_"+step).hide();
		$("#descs2_"+step).show();
		
		$("#spans2_"+step).css("color","#FF0000");
		$(".span_steps2").not("#spans2_"+step).css("color","#5D5D5D");
		
		$(".step_number_updates2").not("#step_number_update2_"+step).hide();
		$("#step_number_update2_"+step).show()
		
		$("#step_number_update2").html(step);
		$("#input_hidden_activate2").val(step);
		$(".list_innerContainter2").animate({left:'+='+137});

	
	}
	
	if(step == 9){
		$('#goLeft2').attr('src','https://www.ooredoo.qa/web/wp-content/uploads/2022/01/next_inactive_arrow.png');
	}else{
		$('#goLeft2').attr('src','https://www.ooredoo.qa/web/wp-content/uploads/2022/01/next_previos_ooredoo.png');
	}
	if(step == 1){
		$('#goRight2').attr('src','https://www.ooredoo.qa/web/wp-content/uploads/2022/01/prev_inactive_arrow.png');
	}else{
		$('#goRight2').attr('src','https://www.ooredoo.qa/web/wp-content/uploads/2022/01/previous_icons_ooredoo.png');
	}
		
	});
	
	
	
	
	//tab1 mobile 3
	$("#goRight3").click(function(){
		var step=$("#input_hidden_activate3").val();
		if(step>1){

		step = parseInt(step) - 1;
		
		$(".paging_desc_item3").not("#descs3_"+step).hide();
		$("#descs3_"+step).show();
		
		$("#spans3_"+step).css("color","#FF0000");
		$(".span_steps3").not("#spans3_"+step).css("color","#5D5D5D");
		
		$(".step_number_updates3").not("#step_number_update3_"+step).hide();
		$("#step_number_update3_"+step).show()
		
		$("#step_number_update3").html(step);
		$("#input_hidden_activate3").val(step);
		$(".list_innerContainter3").animate({left:'+='+137});

	
	}
		
	if(step == 9){
		$('#goLeft3').attr('src','https://www.ooredoo.qa/web/wp-content/uploads/2022/01/next_inactive_arrow.png');
	}else{
		$('#goLeft3').attr('src','https://www.ooredoo.qa/web/wp-content/uploads/2022/01/next_previos_ooredoo.png');
	}
	if(step == 1){
		$('#goRight3').attr('src','https://www.ooredoo.qa/web/wp-content/uploads/2022/01/prev_inactive_arrow.png');
	}else{
		$('#goRight3').attr('src','https://www.ooredoo.qa/web/wp-content/uploads/2022/01/previous_icons_ooredoo.png');
	}
	
	});
	
	//tab 4 
	$("#goRight4").click(function(){
		var step=$("#input_hidden_activate4").val();
		if(step>1){

		step = parseInt(step) - 1;
		
		$(".paging_desc_item4").not("#descs4_"+step).hide();
		$("#descs4_"+step).show();
		
		$("#spans4_"+step).css("color","#FF0000");
		$(".span_steps4").not("#spans4_"+step).css("color","#5D5D5D");
		
		$(".step_number_updates4").not("#step_number_update4_"+step).hide();
		$("#step_number_update4_"+step).show();
		
		$("#step_number_update4").html(step);
		$("#input_hidden_activate4").val(step);
		$(".list_innerContainter4").animate({left:'+='+336});

		
		}
		if(step == 1){
			$('#goRight4').attr('src','https://www.ooredoo.qa/web/wp-content/uploads/2022/01/prev_inactive_arrow.png');
		}else{
			$('#goRight4').attr('src','https://www.ooredoo.qa/web/wp-content/uploads/2022/01/previous_icons_ooredoo.png');
		}
		if(step != 9){
			$('#goLeft4').attr('src','https://www.ooredoo.qa/web/wp-content/uploads/2022/01/next_previos_ooredoo.png');
		}
	});
	
		$("#goRight5").click(function(){
		var step=$("#input_hidden_activate5").val();
		if(step>1){

		step = parseInt(step) - 1;
		
		$(".paging_desc_item5").not("#descs5_"+step).hide();
		$("#descs5_"+step).show();
		
		$("#spans5_"+step).css("color","#FF0000");
		$(".span_steps5").not("#spans5_"+step).css("color","#5D5D5D");
		
		$(".step_number_updates5").not("#step_number_update5_"+step).hide();
		$("#step_number_update5_"+step).show();
		
		$("#step_number_update5").html(step);
		$("#input_hidden_activate5").val(step);
		$(".list_innerContainter5").animate({left:'+='+137});

	
	}
		
	if(step == 9){
		$('#goLeft5').attr('src','https://www.ooredoo.qa/web/wp-content/uploads/2022/01/next_inactive_arrow.png');
	}else{
		$('#goLeft5').attr('src','https://www.ooredoo.qa/web/wp-content/uploads/2022/01/next_previos_ooredoo.png');
	}
	if(step == 1){
		$('#goRight5').attr('src','https://www.ooredoo.qa/web/wp-content/uploads/2022/01/prev_inactive_arrow.png');
	}else{
		$('#goRight5').attr('src','https://www.ooredoo.qa/web/wp-content/uploads/2022/01/previous_icons_ooredoo.png');
	}
	});
		$("#goRight6").click(function(){
		var step=$("#input_hidden_activate6").val();
		if(step>1){

		step = parseInt(step) - 1;
		
		$(".paging_desc_item6").not("#descs6_"+step).hide();
		$("#descs6_"+step).show();
		
		$("#spans6_"+step).css("color","#FF0000");
		$(".span_steps6").not("#spans6_"+step).css("color","#5D5D5D");
		
		$(".step_number_updates6").not("#step_number_update6_"+step).hide();
		$("#step_number_update6_"+step).show();
		
		$("#step_number_update6").html(step);
		$("#input_hidden_activate6").val(step);
		$(".list_innerContainter6").animate({left:'+='+137});

	
	}
	if(step == 9){
		$('#goLeft6').attr('src','https://www.ooredoo.qa/web/wp-content/uploads/2022/01/next_inactive_arrow.png');
	}else{
		$('#goLeft6').attr('src','https://www.ooredoo.qa/web/wp-content/uploads/2022/01/next_previos_ooredoo.png');
	}
	if(step == 1){
		$('#goRight6').attr('src','https://www.ooredoo.qa/web/wp-content/uploads/2022/01/prev_inactive_arrow.png');
	}else{
		$('#goRight6').attr('src','https://www.ooredoo.qa/web/wp-content/uploads/2022/01/previous_icons_ooredoo.png');
	}
	});
		$("#goRight7").click(function(){
		var step=$("#input_hidden_activate7").val();
		if(step>1){

		step = parseInt(step) - 1;
		
		$(".paging_desc_item7").not("#descs7_"+step).hide();
		$("#descs7_"+step).show();
		
		$("#spans7_"+step).css("color","#FF0000");
		$(".span_steps7").not("#spans7_"+step).css("color","#5D5D5D");
		
		$(".step_number_updates7").not("#step_number_update7_"+step).hide();
		$("#step_number_update7_"+step).show();
		
		$("#step_number_update7").html(step);
		$("#input_hidden_activate7").val(step);
		$(".list_innerContainter7").animate({left:'+='+137});

	
	}
	if(step == 9){
		$('#goLeft7').attr('src','https://www.ooredoo.qa/web/wp-content/uploads/2022/01/next_inactive_arrow.png');
	}else{
		$('#goLeft7').attr('src','https://www.ooredoo.qa/web/wp-content/uploads/2022/01/next_previos_ooredoo.png');
	}
	if(step == 1){
		$('#goRight7').attr('src','https://www.ooredoo.qa/web/wp-content/uploads/2022/01/prev_inactive_arrow.png');
	}else{
		$('#goRight7').attr('src','https://www.ooredoo.qa/web/wp-content/uploads/2022/01/previous_icons_ooredoo.png');
	}
	});
	
		$("#goRight8").click(function(){
		var step=$("#input_hidden_activate8").val();
		if(step>1){

		step = parseInt(step) - 1;
		
		$(".paging_desc_item8").not("#descs4_"+step).hide();
		$("#descs8_"+step).show();
		
		$("#spans8_"+step).css("color","#FF0000");
		$(".span_steps8").not("#spans8_"+step).css("color","#5D5D5D");
		
		$(".step_number_updates8").not("#step_number_update8_"+step).hide();
		$("#step_number_update8_"+step).show();
		
		$("#step_number_update8").html(step);
		$("#input_hidden_activate8").val(step);
		$(".list_innerContainter8").animate({left:'+='+137});

	
	}
	if(step == 9){
		$('#goLeft8').attr('src','https://www.ooredoo.qa/web/wp-content/uploads/2022/01/next_inactive_arrow.png');
	}else{
		$('#goLeft8').attr('src','https://www.ooredoo.qa/web/wp-content/uploads/2022/01/next_previos_ooredoo.png');
	}
	if(step == 1){
		$('#goRight8').attr('src','https://www.ooredoo.qa/web/wp-content/uploads/2022/01/prev_inactive_arrow.png');
	}else{
		$('#goRight8').attr('src','https://www.ooredoo.qa/web/wp-content/uploads/2022/01/previous_icons_ooredoo.png');
	}
	});
	
});

//tab1 mobile 1
function fun_span_steps(x){
		allSteps=$(".span_steps").length;
		
		$(".paging_desc_item").not("#descs_"+x).hide();
		$("#descs_"+x).show();
		
		$("#input_hidden_activate").val(x);
		
		$("#spans_"+x).css("color","#FF0000");
		$(".span_steps").not("#spans_"+x).css("color","#5D5D5D");
		
		$(".step_number_updates").not("#step_number_update_"+x).hide();
		$("#step_number_update_"+x).show()

		
		$(".list_innerContainter").animate({left:(-(x-1)*137)-3});
		//$(".list_innerContainter").animate({left:(-(x-1)*137)+8});
		
		if(x == 4){
			$('#goLeft').attr('src','https://www.ooredoo.qa/web/wp-content/uploads/2022/01/next_inactive_arrow.png');
		}else{
			$('#goLeft').attr('src','https://www.ooredoo.qa/web/wp-content/uploads/2022/01/next_previos_ooredoo.png');
		}
		if(x != 1){
			$('#goRight').attr('src','https://www.ooredoo.qa/web/wp-content/uploads/2022/01/previous_icons_ooredoo.png');
		}
		else {
			$('#goRight').attr('src','https://www.ooredoo.qa/web/wp-content/uploads/2022/01/prev_inactive_arrow.png');
		}
	}
	
//tab1 mobile 2
function fun_span_steps2(x){
		allSteps=$(".span_steps2").length;
		
		$(".paging_desc_item2").not("#descs2_"+x).hide();
		$("#descs2_"+x).show();

		$("#input_hidden_activate2").val(x);
		
		$("#spans2_"+x).css("color","#FF0000");
		$(".span_steps2").not("#spans2_"+x).css("color","#5D5D5D");
		
		$(".step_number_updates2").not("#step_number_update2_"+x).hide();
		$("#step_number_update2_"+x).show()

		$(".list_innerContainter2").animate({left:(-(x-1)*137)-3});
		//$(".list_innerContainter").animate({left:(-(x-1)*137)+8});
		
		if(x == 5){
			$('#goLeft2').attr('src','https://www.ooredoo.qa/web/wp-content/uploads/2022/01/next_inactive_arrow.png');
		}else{
			$('#goLeft2').attr('src','https://www.ooredoo.qa/web/wp-content/uploads/2022/01/next_previos_ooredoo.png');
		}
		if(x != 1){
			$('#goRight2').attr('src','https://www.ooredoo.qa/web/wp-content/uploads/2022/01/previous_icons_ooredoo.png');
		}
		else {
			$('#goRight2').attr('src','https://www.ooredoo.qa/web/wp-content/uploads/2022/01/prev_inactive_arrow.png');
		}
	}
	
	//tab1 mobile 3
function fun_span_steps3(x){
		allSteps=$(".span_steps3").length;
		
		$(".paging_desc_item3").not("#descs3_"+x).hide();
		$("#descs3_"+x).show();
		
		$("#input_hidden_activate3").val(x);
		
		$("#spans3_"+x).css("color","#FF0000");
		$(".span_steps3").not("#spans3_"+x).css("color","#5D5D5D");
		
		$(".step_number_updates3").not("#step_number_update3_"+x).hide();
		$("#step_number_update3_"+x).show();
	
		$(".list_innerContainter3").animate({left:(-(x-1)*137)-3});
		//$(".list_innerContainter").animate({left:(-(x-1)*137)+8});
		
		if(x == 7){
			$('#goLeft3').attr('src','https://www.ooredoo.qa/web/wp-content/uploads/2022/01/next_inactive_arrow.png');
		}else{
			$('#goLeft3').attr('src','https://www.ooredoo.qa/web/wp-content/uploads/2022/01/next_previos_ooredoo.png');
		}
		if(x != 1){
			$('#goRight3').attr('src','https://www.ooredoo.qa/web/wp-content/uploads/2022/01/previous_icons_ooredoo.png');
		}
		else {
			$('#goRight3').attr('src','https://www.ooredoo.qa/web/wp-content/uploads/2022/01/prev_inactive_arrow.png');
		}
	}

	//tab1 mobile 4
function fun_span_steps4(x){
		allSteps=$(".span_steps4").length;
		
		$(".paging_desc_item4").not("#descs4_"+x).hide();
		$("#descs4_"+x).show();
		
		$("#input_hidden_activate4").val(x);
		
		$("#spans4_"+x).css("color","#FF0000");
		$(".span_steps4").not("#spans4_"+x).css("color","#5D5D5D");
		
		$(".step_number_updates4").not("#step_number_update4_"+x).hide();
		$("#step_number_update4_"+x).show()

		
		$(".list_innerContainter4").animate({left:(-(x-1)*336)-6});
		//$(".list_innerContainter").animate({left:(-(x-1)*137)+8});
		
		if(x == 9){
			$('#goLeft4').attr('src','https://www.ooredoo.qa/web/wp-content/uploads/2022/01/next_inactive_arrow.png');
		}else{
			$('#goLeft4').attr('src','https://www.ooredoo.qa/web/wp-content/uploads/2022/01/next_previos_ooredoo.png');
		}
		if(x != 1){
			$('#goRight4').attr('src','https://www.ooredoo.qa/web/wp-content/uploads/2022/01/previous_icons_ooredoo.png');
		}
		else {
			$('#goRight4').attr('src','https://www.ooredoo.qa/web/wp-content/uploads/2022/01/prev_inactive_arrow.png');
		}
	}



	//tab1 mobile 5
function fun_span_steps5(x){
		allSteps=$(".span_steps5").length;
		
		$(".paging_desc_item5").not("#descs5_"+x).hide();
		$("#descs4_"+x).show();
		
		$("#input_hidden_activate5").val(x);
		
		$("#spans5_"+x).css("color","#FF0000");
		$(".span_steps5").not("#spans5_"+x).css("color","#5D5D5D");
		
		$(".step_number_updates5").not("#step_number_update5_"+x).hide();
		$("#step_number_update5_"+x).show()

		
		$(".list_innerContainter5").animate({left:(-(x-1)*137)-3});
		//$(".list_innerContainter").animate({left:(-(x-1)*137)+8});
		if(x == 5){
			$('#goLeft5').attr('src','https://www.ooredoo.qa/web/wp-content/uploads/2022/01/next_inactive_arrow.png');
		}else{
			$('#goLeft5').attr('src','https://www.ooredoo.qa/web/wp-content/uploads/2022/01/next_previos_ooredoo.png');
		}
		if(x != 1){
			$('#goRight5').attr('src','https://www.ooredoo.qa/web/wp-content/uploads/2022/01/previous_icons_ooredoo.png');
		}
		else {
			$('#goRight5').attr('src','https://www.ooredoo.qa/web/wp-content/uploads/2022/01/prev_inactive_arrow.png');
		}
	}
	
	
	//tab1 mobile 6
function fun_span_steps6(x){
		allSteps=$(".span_steps6").length;
		
		$(".paging_desc_item6").not("#descs6_"+x).hide();
		$("#descs6_"+x).show();
		
		$("#input_hidden_activate6").val(x);
		
		$("#spans6_"+x).css("color","#FF0000");
		$(".span_steps6").not("#spans6_"+x).css("color","#5D5D5D");
		
		$(".step_number_updates6").not("#step_number_update6_"+x).hide();
		$("#step_number_update6_"+x).show()

		
		$(".list_innerContainter6").animate({left:(-(x-1)*137)-3});
		
		if(x == 3){
			$('#goLeft6').attr('src','https://www.ooredoo.qa/web/wp-content/uploads/2022/01/next_inactive_arrow.png');
		}else{
			$('#goLeft6').attr('src','https://www.ooredoo.qa/web/wp-content/uploads/2022/01/next_previos_ooredoo.png');
		}
		if(x != 1){
			$('#goRight6').attr('src','https://www.ooredoo.qa/web/wp-content/uploads/2022/01/previous_icons_ooredoo.png');
		}
		else {
			$('#goRight6').attr('src','https://www.ooredoo.qa/web/wp-content/uploads/2022/01/prev_inactive_arrow.png');
		}
		//$(".list_innerContainter").animate({left:(-(x-1)*137)+8});
	}


	
	//tab1 mobile 7
function fun_span_steps7(x){
		allSteps=$(".span_steps7").length;
		
		$(".paging_desc_item7").not("#descs7_"+x).hide();
		$("#descs7_"+x).show();
		
		$("#input_hidden_activate7").val(x);
		
		$("#spans7_"+x).css("color","#FF0000");
		$(".span_steps7").not("#spans7_"+x).css("color","#5D5D5D");
		
		$(".step_number_updates7").not("#step_number_update7_"+x).hide();
		$("#step_number_update7_"+x).show()

		
		$(".list_innerContainter7").animate({left:(-(x-1)*137)-3});
		//$(".list_innerContainter").animate({left:(-(x-1)*137)+8});
		
		if(x == 3){
			$('#goLeft7').attr('src','https://www.ooredoo.qa/web/wp-content/uploads/2022/01/next_inactive_arrow.png');
		}else{
			$('#goLeft7').attr('src','https://www.ooredoo.qa/web/wp-content/uploads/2022/01/next_previos_ooredoo.png');
		}
		if(x != 1){
			$('#goRight7').attr('src','https://www.ooredoo.qa/web/wp-content/uploads/2022/01/previous_icons_ooredoo.png');
		}
		else {
			$('#goRight7').attr('src','https://www.ooredoo.qa/web/wp-content/uploads/2022/01/prev_inactive_arrow.png');
		}
	}


	//tab1 mobile 8
function fun_span_steps8(x){
		allSteps=$(".span_steps8").length;
		
		$(".paging_desc_item8").not("#descs8_"+x).hide();
		$("#descs8_"+x).show();
		
		$("#input_hidden_activate8").val(x);
		
		$("#spans8_"+x).css("color","#FF0000");
		$(".span_steps8").not("#spans8_"+x).css("color","#5D5D5D");
		
		$(".step_number_updates8").not("#step_number_update8_"+x).hide();
		$("#step_number_update8_"+x).show()

		
		$(".list_innerContainter8").animate({left:(-(x-1)*137)-3});
		
		
		//$(".list_innerContainter").animate({left:(-(x-1)*137)+8});
		
		
		if(x == 4){
			$('#goLeft8').attr('src','https://www.ooredoo.qa/web/wp-content/uploads/2022/01/next_inactive_arrow.png');
		}else{
			$('#goLeft8').attr('src','https://www.ooredoo.qa/web/wp-content/uploads/2022/01/next_previos_ooredoo.png');
		}
		if(x != 1){
			$('#goRight8').attr('src','https://www.ooredoo.qa/web/wp-content/uploads/2022/01/previous_icons_ooredoo.png');
		}
		else {
			$('#goRight8').attr('src','https://www.ooredoo.qa/web/wp-content/uploads/2022/01/prev_inactive_arrow.png');
		}
				
	}

function addons_tab(tab){
	document.getElementById('add_ons_tab').src="http://ooredoo.qa/cs/OoredooQatar/Images/hala_addons_tab"+tab+".jpg";
	$(".addons").not("#addons"+tab).hide();
	$('#addons'+tab).fadeIn();

}


function add_ons_toggle(q){
	$('#a'+q).toggle();
	$("#q"+q).toggleClass('m_revamp');
	
}
