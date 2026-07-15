//vars for the elements we will be manipulating
const timer = document.querySelector('div#timer');
const startStop = document.querySelector('#startStopBtn');
const reset = document.querySelector('#resetBtn');
//variable to hold id given in each interval run
let timerID;
let seconds=0;
let minutes=0;
let hours=0;
let leadingHours=0;
let leadingMinutes=0;
let leadingSeconds=0;

//function to call each time we want to run the intervals
function start(){
    timerID = setInterval(() => {
     seconds++;
     if(seconds===60){
        seconds=0;
        minutes++;
        if(minutes===60){
            minutes=0;
            hours++;
        }
     }
     if(hours<10){
        leadingHours = '0' + hours.toString();
     }
     else{
        leadingHours = hours.toString();
     }
     if(minutes<10){
        leadingMinutes = '0' + minutes.toString();
     }
     else{
        leadingMinutes = minutes;
     }
     if(seconds<10){
        leadingSeconds = '0' + seconds.toString();
     }
     else{
        leadingSeconds = seconds;
     }
    timer.innerText = leadingHours + ':' + leadingMinutes + ':' + leadingSeconds;
    },1000)
};
startStop.addEventListener('click', (e) => {
    //check which state--this is when not clicked yet(play btn)
    if(!(e.target.matches('.running'))){
        start();
        startStop.innerText = '| |';

    }//has running class so currently running(clicking stop)
    else{
        clearInterval(timerID);
        startStop.innerText='l>';
    }
    //create 2 states for running and not running
    startStop.classList.toggle('running');
});

//just reset all the time values on this click event
reset.addEventListener('click', () => {
    //don't allow if currently running
    if(document.querySelector('button.running')){
        return;
    }
    [hours,minutes,seconds] = [0,0,0,0,0,0];
    timer.innerText= '00:00:00';
});