const quotes = [

  "The only thing we have to fear is fear itself. — Franklin D. Roosevelt",

"I think, therefore I am.” — René Descartes",

"That which does not kill us makes us stronger. — Friedrich Nietzsch",

"Be the change that you wish to see in the world. — Mahatma Gandhi",

"The unexamined life is not worth living. — Socrate",

"Stay hungry, stay foolish.” — Steve Jobs",

"It always seems impossible until it's done. — Nelson Mandela",

"In the middle of difficulty lies opportunity.” — Albert Einstein",

"The journey of a thousand miles begins with a single step.” — Lao Tzu",

"All our dreams can come true, if we have the courage to pursue them.” — Walt Disney",

"Life is what happens when you're busy making other plans.” — John Lennon",

"Knowledge is power.” — Francis Bacon",

"To be, or not to be, that is the question.” — William Shakespeare",

"What you do speaks so loudly that I cannot hear what you say.” — Ralph Waldo Emerson",

"Happiness depends upon ourselves.” — Aristotle",

"The future belongs to those who believe in the beauty of their dreams.” — Eleanor Roosevelt",

"Success is not final, failure is not fatal: it is the courage to continue that counts.” — Winston Churchill",

"Do what you can, with what you have, where you are.” — Theodore Roosevelt",

"You miss 100% of the shots you don't take.” — Wayne Gretzky",

"Give me six hours to chop down a tree and I will spend the first four sharpening the axe.” — Abraham Lincoln"

];

const button = document.querySelector('button');
const quote = document.querySelector('h1');

button.addEventListener('click', () => {
  const index = Math.floor(Math.random()*20);

  quote.textContent = quotes[index];
})