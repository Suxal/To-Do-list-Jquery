const taskinput = $("#taskinput");
const tasklist = $("#tasklist");

function addtask(){
    if(taskinput.val() === ''){
        alert("you must write something");
    }
    else
    {
        let li = $("<li>");
        li.html(taskinput.val());
        tasklist.append(li);
        let span = $("<span>");
        span.html("\u00d7");
        li.append(span);
    }
    taskinput.val('');
    saveData();
}

tasklist.on("click", function(e){
    if($(e.target).is("li")){
        $(e.target).toggleClass("checked");
        saveData();
    }
    else if($(e.target).is("span")){
        $(e.target).parent().remove();
        saveData();
    }
});

function saveData(){
    localStorage.setItem("data", tasklist.html());
}

function showTask(){
    tasklist.html(localStorage.getItem("data"));
}

showTask(); 