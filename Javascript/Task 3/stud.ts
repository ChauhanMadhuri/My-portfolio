// all mark is define

document.write("<h3>" + "All mark is show " + "</h3>");
let mark : number[] = [80,70,60,90];
document.write("All mark are hear = " + mark + "<br>" + "<hr>")

// new mark is add
document.write("<h3>" + "new mark is add using push() " + "</h3>");
mark.push (78);
document.write("after add new mark =" + mark + "<br>" + "<hr>");

//mark is remov
document.write("<h3>" + "last mark is remove using pop() " + "</h3>");
mark.pop();
document.write("After remove the mark =" + mark + "<br>" + "<hr>");

// all mark is display 
document.write("<h3>" + "all mark is display using forecha loop" + "</h3>");
document.write
mark.forEach((mark) => {
 document.write("all mark are display " + mark + "<br>" + "<hr>");
});

//total mark 
document.write("<h3>" + "Total mark is show using for loop " + "</h3>");
let total = 0;

for (let i = 0; i < mark.length; i++) {
    total = total + mark[i];
}

document.write("Total Marks:" + total + "<br>" + "<hr>");

//calclulate avg mark
document.write("<h3>" +  "Average is show " + "</h3>");
let avg ;
avg = total / 4;

document.write("Total average mark = " + avg + "<br>" + "<hr>");

//passed in sub
document.write("<h3>" + "Passing mark is show using filter " + "</h3>");
let passed;
passed = mark.filter((mark) => mark >= 33);

document.write("All passing mark = " + passed + "<br>" + "<hr>");

// fail in sub
document.write("<h3>" + "Failed mark is show using filter " + "</h3>");
let fail;
fail = mark.filter((mark)=> mark <= 33);
document.write("All fail mark = " + fail + "<br>" + "<hr>");

//serching the mark
document.write("<h3>" + "mark serch to find function" + "</h3>");

let serch = 30;

let result;
result = mark.find((mark) => mark === serch );

if (result) {
    document.write("Marks Found:" + result + "<hr>");
} else {
    document.write("Marks Not Found" + "<hr>");
}

//using map function disapy all mark
document.write("<h3>" + "All update mark is disaply using map funtion " + "</h3>");

let updatemark;
updatemark = mark.map((mark) => mark);

document.write("Show all update mark " + updatemark + "<br>" + "<hr>");

