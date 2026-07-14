const question = document.querySelectorAll('div.question');
const answer = document.querySelectorAll('div.answer');
const sequence = document.querySelectorAll('div.sequence');

//loop thru each sequence and assign listneer on the question
//each question click will toggle between active class and non active class for 
//question and answer and that index
for(let i=0; i<sequence.length; i++){
    question[i].addEventListener('click', () => {
        question[i].classList.toggle('active');
        answer[i].classList.toggle('active');
    })
}