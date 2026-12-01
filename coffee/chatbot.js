const chatBody = document.querySelector('.chat-body');
const messageInput = document.querySelector('.message-input');
const sendMessageButton = document.getElementById('send-message');

//create element div
function createMessageElement(content, classes){
    const div = document.createElement('div');
    div.classList.add('message', classes);
    div.innerHTML = content;

    // verificăm dacă dark mode este activ în momentul curent
    const darkModeActive = localStorage.getItem('darkActive') === 'true';
    if (darkModeActive) {
        const msgText = div.querySelector('.message-text');
        if (msgText) msgText.classList.add('dark');
    }

    return div;
}

function generateBotResponse(typingDiv) {
    // eliminăm bulinele
    typingDiv.remove();

    // creăm mesajul botului
    const messageContent = `
        <img class="bot-avatar" src="images/Dorel Vanzari.png" height="50px" width="50px" class="dorelimg">
        <div class="message-text">Momentan sunt in lucru, fac parte din Software 2.0, ca sa pot raspunde concret intrebarilor tale, am nevoie de un server pe site, care va fi valabil in Software 2.0!</div>
    `;
    const incomingMessageDiv = createMessageElement(messageContent, 'bot-message');
    chatBody.appendChild(incomingMessageDiv);

    // derulăm la ultimul mesaj
    chatBody.scrollTop = chatBody.scrollHeight;
}

//handle outgoing and desplay it
function handleOutgoingMessage(userMessage){

    const messageContent = `<div class="message-text">${userMessage}</div>`;
    messageInput.value = '';
    const outgoingMessageDiv = createMessageElement(messageContent, 'user-message');
    chatBody.appendChild(outgoingMessageDiv);

    //simulate bot thinking anim
    setTimeout(() => {
        const messageContent = `<img class="bot-avatar" src="images/Dorel Vanzari.png" height="50px" width="50px" class="dorelimg">
                    <div class="message-text">
                        <div class="thinking-indicator">
                            <div class="dot"></div>
                            <div class="dot"></div>
                            <div class="dot"></div>
                        </div>
                    </div>`;
        const typingDiv = createMessageElement(messageContent, 'bot-message');
        chatBody.appendChild(typingDiv);

        setTimeout(() => {
            generateBotResponse(typingDiv);
        }, 1000);

        chatBody.scrollTop = chatBody.scrollHeight;
    }, 600);
}

//press enter to send in function
messageInput.addEventListener('keydown', (e) => {
    const userMessage = e.target.value.trim();
    if(e.key === 'Enter' && userMessage){
        e.preventDefault();
        handleOutgoingMessage(userMessage);
    }
})

sendMessageButton.addEventListener('click', (e) => {
    e.preventDefault(); // opțional, dacă e într-un form
    const userMessage = messageInput.value.trim(); // ✅ corect
    if (userMessage) {
        handleOutgoingMessage(userMessage);
    }
});
