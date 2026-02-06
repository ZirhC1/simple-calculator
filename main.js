let output = document.getElementById("output")
//the equal buttons(=)
let answer = document.getElementById("answer")
//the clear button(C)
let clear = document.getElementById("clear")
//numbers
let zero = "0"
let one = "1"
let two = "2"
let three = "3"
let four = "4"
let five = "5"
let six = "6"
let seven = "7"
let eight = "8"
let nine = "9"

//operations
let plus = "+"
let minus = "-"
let multiply = "x"
let divide = "÷"

//operationLogic
document.getElementById("addition").addEventListener("click", function(){
        if(true){
            output.textContent += plus
        } 
        
}
)
document.getElementById("subtract").addEventListener("click", function(){
        if(true){
            output.textContent += minus
        } 
        
}
)
document.getElementById("multiplication").addEventListener("click", function(){
        if(true){
            output.textContent += multiply
        } 
        
}
)
document.getElementById("division").addEventListener("click", function(){
        if(true){
            output.textContent += divide
        } 
        
}
)

//outputLogic
document.getElementById("num0").addEventListener("click", function(){
        if(true){
            output.textContent += zero
        } 
        
} )
document.getElementById("num1").addEventListener("click", function(){
        if(true){
            output.textContent += one
        } 
        
} )
document.getElementById("num2").addEventListener("click", function(){
        if(true){
            output.textContent += two
        } 
        
} )
document.getElementById("num3").addEventListener("click", function(){
        if(true){
            output.textContent += three
        } 
        
} )
document.getElementById("num4").addEventListener("click", function(){
        if(true){
            output.textContent += four
        } 
        
} )
document.getElementById("num5").addEventListener("click", function(){
        if(true){
            output.textContent += five
        } 
        
} )
document.getElementById("num6").addEventListener("click", function(){
        if(true){
            output.textContent += six
        } 
        
} )
document.getElementById("num7").addEventListener("click", function(){
        if(true){
            output.textContent += seven
        } 
        
} )
document.getElementById("num8").addEventListener("click", function(){
        if(true){
            output.textContent += eight
        } 
        
} )
document.getElementById("num9").addEventListener("click", function(){
        if(true){
            output.textContent += nine
        } 
        
} )

// equals button
answer.addEventListener("click", function () {
    try {
        let expression = output.textContent

        //converts string operators to java
        expression = expression.replaceAll("x", "*")
        expression = expression.replaceAll("÷", "/")

        let result = eval(expression)

        output.textContent = result
    } catch (error) {
        output.textContent = "Error"
    }
})

//Clear button
clear.addEventListener("click", function (){
output.textContent = ""

})
    


