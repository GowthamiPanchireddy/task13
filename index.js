let arr = [
    {
        url: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSwHXJz-ngNB919Tn4-wqNWTajE-aLFIGSdlQsmKozRMFZmsRrRFsW3fYDm4p0aEMMdXsk&usqp=CAU",
        text: "Doctor"
    },
    {
        url: "https://media.gettyimages.com/id/968080928/vector/engineer-boy-holding-paper-plans.jpg?s=612x612&w=gi&k=20&c=oKBnrGLQyZqp-EyOekNoVbePm0akjDqPIUUtkIsqkRg=",
        text: "Engineer"
    },
    {
        url: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcToGtQRCpAgTPKJ0fqAFlK31FG5haUsotDmMJ1QoU2-33kZRSRi1nJdPDUw1W_5-col4iI&usqp=CAU",
        text: "Scientist"
    },
    {
        url: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQAqcmFVbvxiFqbgFuBpi2fkkOoRfuUgKCsKg&s",
        text: "Actor"
    },
    {
        url: "https://png.pngtree.com/png-vector/20240902/ourmid/pngtree-3d-indian-police-officer-in-uniform-png-image_13721459.png",
        text: "Police"
    },
];

let image = document.getElementById("image");
let text = document.getElementById("text");
let input = document.getElementById("input");
let predict = document.getElementById("predict");

let count = 0;

function startBtn() {
    if (input.value.trim() === "") {
        alert("Invalid Username.");
        return;
    }

    let startButton = event.target;
    startButton.disabled = true;

    let interval = setInterval(function () {
        let random = Math.floor(Math.random() * arr.length);
        image.src = arr[random].url;
        text.textContent = arr[random].text;

        count++;

        if (count === 50) {
            clearInterval(interval);
            count = 0;
            predict.textContent = input.value + "'s future goal is " + arr[random].text;
            input.value = "";
            startButton.disabled = false;
        }
    }, 100);
}
