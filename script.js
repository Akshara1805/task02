document.addEventListener('DOMContentLoaded', () => {

    
    const contactForm = document.getElementById('contact-form');
    const nameInput = document.getElementById('name');
    const emailInput = document.getElementById('email');
    const messageInput = document.getElementById('message');

    contactForm.addEventListener('submit', (event) => {
        event.preventDefault(); // Prevent the form from submitting

        let isValid = true;
        isValid = validateName() && isValid;
        isValid = validateEmail() && isValid;
        isValid = validateMessage() && isValid;

        if (isValid) {
            alert('Form submitted successfully!');
            contactForm.reset();
        }
    });

    const validateName = () => {
        const nameValue = nameInput.value.trim();
        const errorMessage = nameInput.nextElementSibling;
        if (nameValue === '') {
            errorMessage.textContent = 'Name is required.';
            return false;
        }
        errorMessage.textContent = '';
        return true;
    };

    const validateEmail = () => {
        const emailValue = emailInput.value.trim();
        const errorMessage = emailInput.nextElementSibling;
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (emailValue === '') {
            errorMessage.textContent = 'Email is required.';
            return false;
        } else if (!emailPattern.test(emailValue)) {
            errorMessage.textContent = 'Please enter a valid email address.';
            return false;
        }
        errorMessage.textContent = '';
        return true;
    };

    const validateMessage = () => {
        const messageValue = messageInput.value.trim();
        const errorMessage = messageInput.nextElementSibling;
        if (messageValue === '') {
            errorMessage.textContent = 'Message is required.';
            return false;
        }
        errorMessage.textContent = '';
        return true;
    };

    // Add real-time validation on input blur
    nameInput.addEventListener('blur', validateName);
    emailInput.addEventListener('blur', validateEmail);
    messageInput.addEventListener('blur', validateMessage);


    //  Dynamic To-Do List ---
    const newTaskInput = document.getElementById('new-task-input');
    const addTaskBtn = document.getElementById('add-task-btn');
    const taskList = document.getElementById('task-list');

    const addTask = () => {
        const taskText = newTaskInput.value.trim();
        if (taskText !== '') {
            const listItem = document.createElement('li');
            listItem.className = 'task-item';
            
            const taskSpan = document.createElement('span');
            taskSpan.textContent = taskText;

            const removeBtn = document.createElement('button');
            removeBtn.className = 'remove-task-btn';
            removeBtn.textContent = '×';
            removeBtn.setAttribute('aria-label', `Remove task: ${taskText}`);

            listItem.appendChild(taskSpan);
            listItem.appendChild(removeBtn);
            taskList.appendChild(listItem);

            newTaskInput.value = '';
            newTaskInput.focus();
        }
    };

    addTaskBtn.addEventListener('click', addTask);
    newTaskInput.addEventListener('keypress', (event) => {
        if (event.key === 'Enter') {
            addTask();
        }
    });
    
    // Use event delegation for removing tasks
    taskList.addEventListener('click', (event) => {
        if (event.target.classList.contains('remove-task-btn')) {
            const listItem = event.target.closest('.task-item');
            if (listItem) {
                taskList.removeChild(listItem);
            }
        }
    });

});