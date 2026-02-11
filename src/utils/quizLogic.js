export const generateMockQuestions = (skills, careerGoal) => {
    // This is a mock function. In a real app, this would call an AI endpoint.
    // For now, we return a fixed set of questions but pretend they are generated dynamically.

    const questions = [
        {
            id: 1,
            skill: "JavaScript",
            type: "code",
            question: "What is the output of the following code?",
            code: `console.log(typeof null);
console.log(typeof undefined);`,
            options: [
                "'object', 'undefined'",
                "'null', 'undefined'",
                "'object', 'object'",
                "'undefined', 'undefined'"
            ],
            correct: 0,
            difficulty: "Easy",
            explanation: "In JavaScript, `typeof null` is historically 'object', while `typeof undefined` is 'undefined'."
        },
        {
            id: 2,
            skill: "React",
            type: "conceptual",
            question: "Which hook is used to perform side effects in a function component?",
            options: [
                "useState",
                "useEffect",
                "useContext",
                "useReducer"
            ],
            correct: 1,
            difficulty: "Easy",
            explanation: "`useEffect` is tailored for side effects like data fetching, subscriptions, or manually changing the DOM."
        },
        {
            id: 3,
            skill: "System Design",
            type: "scenario",
            question: `You are building a real-time chat app for ${careerGoal}. Which protocol is best?`,
            options: [
                "HTTP/REST",
                "WebSockets",
                "FTP",
                "SMTP"
            ],
            correct: 1,
            difficulty: "Medium",
            explanation: "WebSockets provide a persistent connection for real-time, bidirectional communication."
        },
        {
            id: 4,
            skill: "JavaScript",
            type: "code",
            question: "What is the result of this Promise execution?",
            code: `Promise.resolve(1)
  .then(x => x + 1)
  .then(x => { throw new Error('My Error') })
  .catch(() => 1)
  .then(x => x + 1)
  .then(x => console.log(x))
  .catch(console.error)`,
            options: [
                "2",
                "3",
                "My Error",
                "Uncaught Error"
            ],
            correct: 0,
            difficulty: "Hard",
            explanation: "The catch block returns 1, which flows into the next then as x, making x+1 = 2."
        },
        {
            id: 5,
            skill: "React",
            type: "conceptual",
            question: "What prevents a React component from re-rendering strictly based on props?",
            options: [
                "React.memo",
                "useMemo",
                "shouldComponentUpdate",
                "All of the above"
            ],
            correct: 3,
            difficulty: "Medium",
            explanation: "React.memo (HOC), useMemo (hook), and shouldComponentUpdate (class lifecycle) all help control re-renders."
        }
    ];

    return questions;
};

export const determineNextDifficulty = (currentDifficulty, isCorrect) => {
    const levels = ["Easy", "Medium", "Hard"];
    let idx = levels.indexOf(currentDifficulty);

    if (isCorrect) {
        return levels[Math.min(idx + 1, levels.length - 1)];
    } else {
        return levels[Math.max(idx - 1, 0)];
    }
};
