
let display = document.getElementById("display")

function btn(key){
    display.value+=key;
}
 function calculate() {
      try {
        display.value = eval(display.value);
      } catch {
        display.value = "Error";
      }
    }
function back(){
    display.value=display.value.slice(0,-1)
}
   function clears(){
    display.value=""
   }