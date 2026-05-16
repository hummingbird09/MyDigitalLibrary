const title = document.querySelector('#Book-Title');
const author = document.querySelector('#Author');
const cards = document.querySelector('.cards');
const submit = document.querySelector('#submit-btn');
const status = document.querySelector("#status");

submit.addEventListener('click', () => {
    let titlev = title.value;
    let authorv = author.value;
    let statusv = status.value;





    if (titlev === "" || authorv === "") {
        alert("Can't add empty book item");
        return;
    }

    const bookItem = document.createElement('div');
    bookItem.classList.add('book-card');

    bookItem.innerHTML = `
        <div class="card-icon">
            <img src="https://pxcollections.co.in/wp-content/uploads/2025/07/no-dp-instagram-1.jpg" alt="cover">
        </div>
        <div class="card-info">
            <h3>${titlev}</h3>
            <p>By: ${authorv}</p>
            <span class="status-badge">${statusv}</span>
        </div>
        <button class="delete-btn">Remove</button>
    `;

    if(statusv == "Plan to read"){
        bookItem.style.backgroundColor = "#7EACB5";
    }

     if(statusv == "reading"){
        bookItem.style.backgroundColor = "#FAB95B";
    }

    if(statusv == "finished"){
        bookItem.style.backgroundColor = "#7FB77E";
    }

    
    if(statusv == "did not finish"){
        bookItem.style.backgroundColor = "#A82323";
        bookItem.style.color = "white";
    }
    

    const deleteBtn = bookItem.querySelector('.delete-btn');
    deleteBtn.addEventListener('click', () => {
        bookItem.remove();
    });

    cards.appendChild(bookItem);

    title.value = "";
    author.value = "";
});
