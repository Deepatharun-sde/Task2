// 1 Celsius To Fahrenheit

function convertTemperature(temperature, type) {
  if (type.toLowerCase() === 'c') {
    // Convert Celsius to Fahrenheit
    const fahrenheit = (temperature * 9 / 5) + 32;
    return `${temperature}°C is ${fahrenheit.toFixed(2)}°F`;

  } 
  
  else if (type.toLowerCase() === 'f') {
    // Convert Fahrenheit to Celsius
    const celsius = (temperature - 32) * 5 / 9;
    return `${temperature}°F is ${celsius.toFixed(2)}°C`;
  } 
}

console.log(convertTemperature(25, 'c'));
console.log(convertTemperature(77, 'f'));



// 2 Captalize first word

function capitalizeWords(sentence) {
  const words = sentence.split(' ');

  const capitalizedWords = words.map(word => {
    return word.charAt(0).toUpperCase() + word.slice(1);
  });

  return capitalizedWords.join(' ');
}

console.log(capitalizeWords("full stack development")); 

// 3 Toggle Button

const toggleButton = document.getElementById("toggleBtn");
const messageElement = document.getElementById("message");

toggleButton.addEventListener("click", () => {
  messageElement.classList.toggle("hidden");
});


// 4 Second largest number

function findSecondLargest(arr) {
 
  let largest = -Infinity;
  let secondLargest = -Infinity;

  for (let i = 0; i < arr.length; i++) {
    const currentNum = arr[i];

    if (currentNum > largest) {
      secondLargest = largest; 
      largest = currentNum;    
    } else if (currentNum > secondLargest && currentNum < largest) {
      secondLargest = currentNum; 
    }
  }

    return secondLargest;
  }


arr=[1,3,6,7]
console.log(findSecondLargest(arr));


// 5 Create To do Task

document.addEventListener('DOMContentLoaded', () => {
    const taskInput = document.getElementById('taskInput');
    const addTaskBtn = document.getElementById('addTaskBtn');
    const taskList = document.getElementById('taskList');

    // Function to add a new task
    const addTask = () => {
        const taskText = taskInput.value.trim();
        if (taskText === '') {
            alert('Please enter a task!');
            return;
        }

        const listItem = document.createElement('li');
        listItem.innerHTML = `
            <span>${taskText}</span>
            <button class="delete-btn">Delete</button>
        `;
        taskList.appendChild(listItem);

        // Clear the input field
        taskInput.value = '';

        // Add event listener to the delete button
        const deleteButton = listItem.querySelector('.delete-btn');
        deleteButton.addEventListener('click', () => {
            taskList.removeChild(listItem);
        });
    };

    // Event listener for adding task via button click
    addTaskBtn.addEventListener('click', addTask);

    taskInput.addEventListener('keypress', (event) => {
        if (event.key === 'Enter') {
            addTask();
        }
    });
});





