const quotes =[
    "Keep your face always toward the sunshine—and shadows will fall behind you.",
    "Positive vibes only, because life is too short for negativity.",
    "Wherever you go, bring your own sunshine.",
    "Stay positive, work hard, and make it happen.",
    "Good vibes happen on the tides of positivity.",
    "“Choose positivity every day.",
    "A positive mind creates a positive life.",
    "Surround yourself with people who bring out the best in you.",
    "Happiness is a choice, choose it daily.",
    "Let your smile change the world.",
    "Positive thoughts bring positive results.",
    "Shine bright like the sun and spread good energy.",
    "Every day may not be good, but there is something good in every day.",
    "Be the reason someone smiles today.",
    "Think positive, feel positive, live positive.",
    "Your vibe attracts your tribe.",
    "Start each day with a grateful heart.",
    "Small positive steps lead to big success.",
    "Fill your life with positive energy and love.",
    "Good things happen to those who stay positive."
];
const button = document.querySelector('button');
const quote =document.querySelector('h1');
    button.addEventListener('click',()=>{
        const index = Math.floor(Math.random()*20);

        quote.textContent = quotes[index];
    })
