// // Game State
// const gameState = {
//     currentPage: 0,
//     choices: [],
//     inventory: [],
//     companion: null,
//     gameRunning: true
// };

// // Utility Functions
// function displayStory(text) {
//     const storyText = document.getElementById('storyText');
//     storyText.innerHTML = '';
    
//     // Split text into paragraphs and display with animation
//     const paragraphs = text.split('\n\n');
    
//     paragraphs.forEach((para, index) => {
//         setTimeout(() => {
//             const p = document.createElement('p');
//             p.textContent = para;
//             storyText.appendChild(p);
//             storyText.scrollTop = storyText.scrollHeight;
//         });
//     });
// }

// function displayChoices(choicesArray) {
//     const choicesContainer = document.getElementById('choicesContainer');
//     choicesContainer.innerHTML = '';
    
//     choicesArray.forEach((choice, index) => {
//         const button = document.createElement('button');
//         button.className = 'choice-btn';
//         button.textContent = choice.text;
//         button.onclick = () => choice.action();
//         choicesContainer.appendChild(button);
//     });
// }

// function clearStory() {
//     document.getElementById('storyText').innerHTML = '';
//     document.getElementById('choicesContainer').innerHTML = '';
// }

// function intro() {
//     displayStory(`What do you do?`, () => {
//         displayChoices([
//             {
//                 text: "1. Investigate the hole in the wall",
//                 action: () => {
//                     clearStory();
//                     page1();
//                 }
//             },
//             {
//                 text: "2. Investigate the pile of leaves and twigs",
//                 action: () => {
//                     clearStory();
//                     page2();
//                 }
//             }
//         ]);
//     });
// }

// // game

// // Initialize Game
// document.addEventListener('DOMContentLoaded', () => {
//     document.getElementById('restartBtn').addEventListener('click', () => {
//         clearStory();
//         intro();
//     });

//     document.getElementById('saveBtn').addEventListener('click', () => {
//         // Implement save functionality
//         localStorage.setItem('gameState', JSON.stringify(gameState));
//         alert('Game saved!');
//     });

//     document.getElementById('loadBtn').addEventListener('click', () => {
//         // Implement load functionality
//         const saved = localStorage.getItem('gameState');
//         if (saved) {
//             // Load logic here
//             alert('Game loaded!');
//         } else {
//             alert('No saved game found!');
//         }
//     });

//     // Start the game
//     intro();
// });