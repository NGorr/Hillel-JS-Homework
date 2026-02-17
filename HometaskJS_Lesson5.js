let x = 0.5; //Number(prompt("Введіть число"));
let y = -5;//Number(prompt("Введіть ступінь"));
	
	function getValidationStatus(x,y) {
	  let resultCheck = "";
	  if (typeof (x) !== 'number'||isNaN(x)){    
	    resultCheck = "X - помилка";
		console.log (typeof(x));
		console.log (resultCheck, "X - Не число, введіть коректний параметр");
		return resultCheck;
	     }
	
	  if (typeof (y) !== 'number'||isNaN(y)) {       
	     resultCheck = "Y - помилка"
		 console.log (resultCheck);
	     return resultCheck;
	     }	     
	  if (y === 0) {   
	     resultCheck = "Нуль"
		 console.log (resultCheck);
	     return resultCheck;
	    }
	  if (y<0 === true){
	      resultCheck = "Y-Від'ємне число";
		  console.log (resultCheck);
	      return resultCheck;
	    }
	   if (y<0 === false){
	      resultCheck = "Y-Додатне число";
		  console.log (resultCheck);  
	      return resultCheck;
	    }
	  }    
	
	function pow(x, y){
		let result = '1';
		if (x==0) {
			result = 0;
			return result; ;
		}		
	   switch (getValidationStatus(x,y)){
		case "X - помилка":
		  result ="Основа Х -не число";
	      return result;	
	    case  "Y - помилка":
	      result="Ступінь Н -не число";
	      return result;
	    case  "Нуль":
	      return  1;
	    case  "Y-Від'ємне число":
	      y=-y;
	      for (let i=1; i<=y; i++){
	      result *= x;	      
	      //console.log ("Result is") + result
          }
          result = 1/result
	      return result;
	      
	    case "Y-Додатне число":
	      for (let i=1; i<=y; i++){
	      result *= x;      	      
	      }
          return result;
		default:
			return "Невідома помилка"; 
	    }
	  }
console.log (x, y)
console.log ("pov is " + pow(x,y));
