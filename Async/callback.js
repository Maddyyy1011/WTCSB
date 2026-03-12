setTimeout(()=>{
    console.log("first");
},4000)

let count=0;
let id=setInterval(()=>{
    console.log("First");
    count++;
    if(count===5){
        clearInterval(id);
    }
},2000);

function roll(num,next){
    setTimeout(()=>{
        console.log("roll. no. is " + num);
        if (next)next();
    },1555)
}

roll(12212,()=>{
    console.log("wait its getting downloaded");
    roll(12312,()=>{
        console.log("wait its getting downloaded");
        roll(12412,()=>{
            console.log("wait its almost over");
            roll(12512);
        });
    });
})

let uiTeam = ["Aman", "Riya", "Kunal"];
let flutterTeam = ["Neha", "Rahul", "Priya"];

function showMenu() {
    console.log("UI Team:", uiTeam);
    console.log("Flutter Team:", flutterTeam);

    let mergedTeam = [...uiTeam, ...flutterTeam];
    console.log("Merged Team:", mergedTeam);

    console.log("\nMenu:");
    console.log("1. Show UI Team");
    console.log("2. Show Flutter Team");
    console.log("3. Show Merged Team");
}

function display(teamType, option) {
    switch (teamType) {
        case "ui":
            console.log("UI Team:", uiTeam);
            break;

        case "flutter":
            console.log("Flutter Team:", flutterTeam);
            break;

        case "merged":
            let merged = [...uiTeam, ...flutterTeam];
            console.log("Merged Team:", merged);
            break;

        default:
            console.log("Invalid team type!");
    }
}

showMenu();

display("ui");
display("flutter");
display("merged");
