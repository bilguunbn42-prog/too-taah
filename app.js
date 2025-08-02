//for -> davtalt -> ijilhen uildelte code iig davthad ashiglana
// for(hedees ehleh;hed hurtel;nemegdeh/hasagdah){ davtah code}
// for(var iso = 1; iso<=10; iso++){
	// console.log(iso+".bat");
// }
// for(var clove = 10; clove>=1; clove--){
// 	console.log(clove);
// }

// for(var sage = 1; sage<=20; sage++){
	// if(sage%2==0){
// 	console.log(sage);
// 	}
// }
// for(var spike = 1; spike<=100; spike++){
// 	if(spike%3==0 && spike%5==0){
	// 	console.log(spike);
	// }
// }

// for(var deadlock = 1; deadlock<=10; deadlock++){
// 	console.log("5"+"*"+deadlock+"="+deadlock*5);
// }
// random 1-10
var omen = Math.floor(Math.random()*10)+1;
console.log(omen);
for(var clove = 3; clove>=1; clove--){
var iso = +prompt("1-10 hurtelh toog ol "+"heart"+clove);
if(iso <= 0 || iso > 10){
	alert("toogoo zuv bichn uu "+(clove-1));
	}
else if(iso == omen){
	alert("zuv taalaa "+"heart"+clove+" iim amitai ylla");
	break;
}
else if(iso > omen || iso < omen ){
	if(iso > omen){
	alert("buruu bn ih bn "+"heart"+(clove-1));
	}
	else if(iso < omen){
		alert("buruu bn baga bn "+"heart"+(clove-1));
	}
}
	
}
if(clove<1){
	alert("ta hojigdloo ");
}