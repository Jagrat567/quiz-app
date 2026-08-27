async function main() {
    const url = "https://the-trivia-api.com/v2/questions"
    const data = await fetch(url)
    const response = await data.json()
    console.log(response)
    // console.log(response[0])
    // console.log(response[0].category)
    // console.log(response[0].question)
    // console.log(response[0].question.text)
    // console.log(response[0].correctAnswer)
    // console.log(response[0].incorrectAnswers)
    // console.log(response[0].incorrectAnswers[0])
    // console.log(response[0].incorrectAnswers[1])
    // console.log(response[0].incorrectAnswers[2])

    let currentIndex = 0;
    let score = 0;

    let startBtn = document.querySelector(".startBtn");
    let quizCard = document.querySelector(".quiz-card");
    quizCard.style.display = "none"

    startBtn.addEventListener("click",()=>{
        startBtn.style.display = "none";
        quizCard.style.display = "";
        displayQuestion(currentIndex);
    })

    let question = document.querySelector(".question")
    let option1 = document.querySelector(".option1")
    let option2 = document.querySelector(".option2")
    let option3 = document.querySelector(".option3")
    let option4 = document.querySelector(".option4")

    let option_1 = document.querySelector("#option_1")
    let option_2 = document.querySelector("#option_2")
    let option_3 = document.querySelector("#option_3")
    let option_4 = document.querySelector("#option_4")


    let questionIndex = document.querySelector(".question-index")
    let answer = document.querySelector(".answer")
    let scoreValue = document.querySelector(".score-value")
    let submitBtn = document.querySelector(".submitBtn")

    scoreValue.innerHTML = `Score: ${score}`;

    submitBtn.addEventListener("click",()=>{
        let selectedOption = document.querySelector('input[name="quiz"]:checked');
        if (!selectedOption) {
            alert("Please select an answer first!");
            return;
        }
        if (selectedOption.value === response[currentIndex].correctAnswer) {
            score++
            answer.innerHTML = "Correct Answer"
            answer.style.color = "green";
            // setTimeout(() => {
            //     answer.innerHTML = ""
            // }, 2000);
            console.log(score)
            console.log(selectedOption)
            console.log(response[currentIndex].correctAnswer)
            scoreValue.innerHTML = `Score: ${score}`;
        }
        else{
            // score--
            answer.innerHTML = "Wrong Answer";
            answer.style.color = "red";
            // setTimeout(() => {
            //     answer.innerHTML = ""
            // }, 2000);
            console.log(score)
            scoreValue.innerHTML = `Score: ${score}`;
        }
    })

    let finishBox = document.querySelector(".finish-box");
    finishBox.style.display = "none";

    let nextbtn = document.querySelector(".next")
    nextbtn.addEventListener('click',()=>{
        answer.innerHTML = ""
        if (currentIndex < 9) {
            currentIndex++;
            displayQuestion(currentIndex);
        } else {
            finishBox.style.display = "";
            quizCard.style.display = "none";
        }

    })

    let previousBtn = document.querySelector(".back")
    previousBtn.addEventListener("click",()=>{
        if (currentIndex > 0) {
            answer.innerHTML = ""
            currentIndex--;
            displayQuestion(currentIndex);
        }
    })

    let level = document.querySelector(".difficulty-level")


    function displayQuestion(index) {
    // 1. Create a NEW array combining correct and incorrect answers
        let options = [...response[index].incorrectAnswers, response[index].correctAnswer];

        // 2. Shuffle the array randomly
        options.sort(() => Math.random() - 0.5);

        // 3. Render
        question.innerHTML = response[index].question.text;
        option1.innerHTML = options[0];
        option2.innerHTML = options[1];
        option3.innerHTML = options[2];
        option4.innerHTML = options[3];

        option_1.value = options[0];
        option_2.value = options[1];
        option_3.value = options[2];
        option_4.value = options[3];

        questionIndex.innerHTML = `Questions : ${index+1}/10`;

        option_1.checked = false
        option_2.checked = false
        option_3.checked = false
        option_4.checked = false
        level.innerHTML = `Level : ${response[index].difficulty}`;
    }
}

main()