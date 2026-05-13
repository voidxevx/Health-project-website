//! Quiz Logic
//! 4/29/2026 - Nyx

class QuizAnswer {
    constructor(title, is_correct) {
        this.title = title;
        this.is_correct = is_correct;
    }
}

class Quiz {
    constructor(question, answers) {
        this.question = question;
        this.answers = answers;
    }

    render(canvas) {
        canvas.replaceChildren();
        const title = document.createElement("div");
        title.className = "quiz_title";
        title.innerText = current_quiz.question;
        canvas.append(title);

        current_quiz.answers.forEach(answer => {
            const answer_box = document.createElement("div");
            answer_box.className = "quiz_option";
            answer_box.innerText = answer.title;
            canvas.append(answer_box);
            if (answer.is_correct) {
                answer_box.addEventListener('click', async (e) => {
                    const correct_anim = answer_box.animate([
                        { transform: "scale(100%)" },
                        { transform: "scale(125%)", backgroundColor: 'green' },
                        { transform: "scale(80%)" },
                    ], {
                        duration: 300,
                        iterations: 1,
                    });
                    correct_anim.play();
                    await correct_anim.finished;
                    correct_answers++;
                    next_question();
                })
            } else {
                answer_box.addEventListener('click', async (e) => {
                    const wrong_anim = answer_box.animate([
                        { transform: "scale(100%)" },
                        { transform: "scale(125%)", backgroundColor: 'red' },
                        { transform: "scale(80%)" },
                    ], {
                        duration: 300,
                        iterations: 1,
                    });
                    wrong_anim.play();
                    await wrong_anim.finished;
                    next_question();
                })
            }
        });
    }
}

const QUIZZES = [
    new Quiz("When are inhalants safe to consume", [
        new QuizAnswer("Always", false),
        new QuizAnswer("Never", true),
        new QuizAnswer("After building a tolerance", false),
        new QuizAnswer("Sometimes", false),
    ]),
    new Quiz("Which of the below are examples of side effect of taking inhalants?", [
        new QuizAnswer("death, asphyxiation, brain damage", true),
        new QuizAnswer("spontaneous combustion, pregnancy, greening", false),
        new QuizAnswer("There are no size effects", false)
    ]),
    new Quiz("What ages do people take inhalants", [
        new QuizAnswer("1-5", false),
        new QuizAnswer("5-15", true),
        new QuizAnswer("15-20", false),
        new QuizAnswer("20-40", false),
        new QuizAnswer("40+", false),
        new QuizAnswer("All ages", false),
    ]),
    new Quiz("Are inhalants addictive?", [
        new QuizAnswer("Yes", true),
        new QuizAnswer("Very Addictive", true),
        new QuizAnswer("No", false),
        new QuizAnswer("Sometimes", false)
    ]),
    new Quiz("What is the best way to reduce harm?", [
        new QuizAnswer("Take inhalants every day to build an immunity", false),
        new QuizAnswer("Take only in small amounts", false),
        new QuizAnswer("Don't take inhalants", true),
        new QuizAnswer("Attack people who do inhalants", false)
    ]),
];

const quiz_body = document.getElementById("quiz_body")

let correct_answers = 0;
let current_quiz_idx = 0;
let current_quiz = QUIZZES[current_quiz_idx];

function next_question() {
    current_quiz_idx++;
    if (current_quiz_idx >= QUIZZES.length) {
        finish_quiz();
        return;
    }
    current_quiz = QUIZZES[current_quiz_idx];
    current_quiz.render(quiz_body);
}

function last_question() {
    if (current_quiz_idx === 0) 
        return;
    current_quiz_idx--;
    current_quiz = QUIZZES[current_quiz_idx];
    current_quiz.render(quiz_body);
}

const GOOD_JOB_RESPONSES = [
    "Amazing!",
    "Good Job!",
    "True glue sniffer!",
    "Perfect!",
    "Yippie!",
];

const BAD_JOB_RESPONSES = [
    "Better luck next time",
    ":(",
    "Go sniff more glue",
    "Try again",
]

function finish_quiz() {
    quiz_body.replaceChildren();
    const end_card = document.createElement('div');
    end_card.className = "quiz_end_card";
    const correctness = correct_answers / QUIZZES.length;

    let response = null;
    if (correctness >= 0.75) {
        response = GOOD_JOB_RESPONSES[Math.floor(Math.random() * GOOD_JOB_RESPONSES.length)];
    } else {
        response = BAD_JOB_RESPONSES[Math.floor(Math.random() * BAD_JOB_RESPONSES.length)];
    }
    end_card.innerText = "Results: " + Math.floor(correctness * 100) + "%\n" + response;
    quiz_body.append(end_card);
}

function reset() {
    correct_answers = 0;
    current_quiz_idx = 0;
    current_quiz = QUIZZES[0];
    current_quiz.render(quiz_body);
}

current_quiz.render(quiz_body);