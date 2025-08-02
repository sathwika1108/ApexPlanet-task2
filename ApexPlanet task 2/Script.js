// Contact Form Validation
const contactForm = document.getElementById('contactForm');
const formError = document.getElementById('form-error');
const formSuccess = document.getElementById('form-success');

contactForm.addEventListener('submit', function(event) {
  formError.textContent = "";
  formSuccess.textContent = "";

  const name = contactForm.name.value.trim();
  const email = contactForm.email.value.trim();
  let errorMessages = [];

  if (name === "") {
    errorMessages.push("Name is required.");
  }

  const emailRegex = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;
  if (!emailRegex.test(email)) {
    errorMessages.push("Please enter a valid email address.");
  }

  if (errorMessages.length > 0) {
    formError.textContent = errorMessages.join(' ');
    event.preventDefault();
  } else {
    formSuccess.textContent = "Thank you! Your message was sent.";
    event.preventDefault(); // Prevent actual form submission
    contactForm.reset();
  }
});

// TO-DO List Functionality
const addTaskBtn = document.getElementById('add-task-btn');
const newTaskInput = document.getElementById('new-task-input');
const todoList = document.getElementById('todo-list');

function createTaskElement(text) {
  const li = document.createElement('li');
  const taskText = document.createElement('span');
  taskText.textContent = text;
  li.appendChild(taskText);

  // Toggle complete
  taskText.style.cursor = 'pointer';
  taskText.addEventListener('click', () => {
    li.classList.toggle('completed');
  });

  // Remove button
  const removeBtn = document.createElement('button');
  removeBtn.className = 'remove-btn';
  removeBtn.textContent = '✖';
  removeBtn.addEventListener('click', () => {
    todoList.removeChild(li);
  });

  li.appendChild(removeBtn);
  return li;
}

function addTask() {
  const task = newTaskInput.value.trim();
  if (task === "") {
    newTaskInput.style.border = "2px solid var(--danger)";
    setTimeout(() => newTaskInput.style.border = "", 1200);
    return;
  }
  todoList.appendChild(createTaskElement(task));
  newTaskInput.value = "";
}

addTaskBtn.addEventListener('click', addTask);
newTaskInput.addEventListener('keypress', (e) => {
  if (e.key === 'Enter') {
    addTask();
  }
});