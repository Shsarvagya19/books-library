const myLibrary = [];
let currSort = "az";
let editingBookId = null;

class Book{
    #id = crypto.randomUUID();
    title = null;
    author = null;
    pages = null;
    cover = null;
    read = null;

    constructor(title,author,pages,cover,read){
        this.title = title;
        this.author = author;
        this.pages = pages;
        this.cover = cover;
        this.read = read;
    }

    get id(){
        return this.#id;
    }
}


function addBookToLib(title,author,pages,cover,read){
    let newBook = new Book(title,author,pages,cover,read);
    myLibrary.push(newBook);
    if (currSort === "az") {
        myLibrary.sort((a, b) => a.title.localeCompare(b.title));
    } else if (currSort === "za") {
        myLibrary.sort((a, b) => b.title.localeCompare(a.title));
    }


    displayAllBook(myLibrary);
}

let btn = document.querySelector(".menu");
let hDiv = document.querySelector(".hidden");
let ic = document.querySelector(".fa-angle-down");
let aBtn = document.querySelector(".add-book");
let overlay = document.querySelector(".overlay");
let modal = document.querySelector(".book-modal");
let cBtn = document.querySelector(".cancel-btn");
let form = document.querySelector(".book-form");
let titleinput = document.querySelector("#book-title");
let authorinput = document.querySelector("#book-author");
let pagesinput = document.querySelector("#book-pages");
let coverinput = document.querySelector("#book-cover");
let readinput = document.querySelector("#book-read");
let cDiv = document.querySelector(".container");

function openModal(){
    overlay.classList.add("open");
}

function closeModal(){
    overlay.classList.remove("open");
    form.reset();
}

form.addEventListener("submit",(e)=>{
    e.preventDefault();
    let title = titleinput.value;
    let author = authorinput.value;
    let pages = pagesinput.value;
    let cover = coverinput.value;
    let read = readinput.checked;
    if (editingBookId === null) {
    addBookToLib(title, author, pages, cover, read);
} else {
    const book = myLibrary.find(book => book.id === editingBookId);

    if (!book) return;

    book.title = title;
    book.author = author;
    book.pages = pages;
    book.cover = cover;
    book.read = read;

    if (currSort === "az") {
    myLibrary.sort((a, b) => a.title.localeCompare(b.title));
} else if (currSort === "za") {
    myLibrary.sort((a, b) => b.title.localeCompare(a.title));
}

    displayAllBook(myLibrary);

    editingBookId = null;
}
    closeModal();
});

aBtn.addEventListener("click",()=>{
    editingBookId = null;
    form.reset();
    openModal();
});
overlay.addEventListener("click",(e)=>{
    if(e.target==overlay){
        closeModal();
    }
});

cBtn.addEventListener("click",()=>{
    closeModal();
});

document.addEventListener("keydown",(e)=>{
    if(e.key==="Escape"){
        closeModal();
    }
});

btn.addEventListener("click",(e)=>{
    hDiv.classList.toggle("open");
    ic.classList.toggle("rotate");
});

let nav = document.querySelector(".right-nav");
document.addEventListener("click", (e) => {
    if(!nav.contains(e.target)){
        hDiv.classList.remove("open");
    }
});


function addCard(newBook){
    let bookDiv = document.createElement("div");
    bookDiv.classList.add("book-card");
    cDiv.append(bookDiv);

    bookDiv.dataset.id = newBook.id;

    let coverDiv = document.createElement("div");
    coverDiv.classList.add("cover");
    let cimg = document.createElement("img");
    bookDiv.appendChild(coverDiv);
    coverDiv.appendChild(cimg);
    cimg.src = newBook.cover;
    cimg.alt = newBook.title;
    
    let contentDiv = document.createElement("div");
    contentDiv.classList.add("content");
    bookDiv.append(contentDiv);

    let infoDiv = document.createElement("div");
    infoDiv.classList.add("book-info");
    contentDiv.appendChild(infoDiv);
    let btitle = document.createElement("h3");
    btitle.textContent = newBook.title;
    infoDiv.appendChild(btitle);
    let bauthor = document.createElement("p");
    let bpages = document.createElement("p");

    bauthor.textContent = `by ${newBook.author}`;
    bpages.textContent = `${newBook.pages} pages`;

    infoDiv.append(bauthor);
    infoDiv.append(bpages);

    let statusDiv = document.createElement("div");
    statusDiv.classList.add("status");
    infoDiv.append(statusDiv);
    let span = document.createElement("span");
    span.textContent = "Read";
    statusDiv.appendChild(span);
    let swi = document.createElement("label");
    let inp = document.createElement("input");
    let slider = document.createElement("span");
    swi.classList.add("switch");
    statusDiv.append(swi);
    inp.type = "checkbox";
    inp.checked=newBook.read;

    swi.appendChild(inp);
    slider.classList.add("slider","round");
    swi.append(slider);

    let actionDiv = document.createElement("div");
    actionDiv.classList.add("action");
    contentDiv.appendChild(actionDiv);

    let ie = document.createElement("i");
    ie.classList.add("fa-solid","fa-pencil");
    let edit = document.createElement("button");
    edit.classList.add("edit");
    actionDiv.appendChild(edit);
    edit.append(ie,"Edit");
    let rem = document.createElement("button");
    rem.classList.add("remove");
    let idel = document.createElement("i");
    idel.classList.add("fa-regular","fa-trash-can");
    rem.append(idel,"Delete");
    actionDiv.append(rem);

    
}
function displayAllBook(newArr){
    cDiv.innerHTML = "";
    newArr.forEach(book=>{
        addCard(book);
    });
}

function deleteBook(uid){
    const index = myLibrary.findIndex(book => book.id === uid);
    if(index===-1) return;
    myLibrary.splice(index,1);
    displayAllBook(myLibrary);
}

function editBook(uid){
    editingBookId = uid;
    const book = myLibrary.find(book=>book.id===uid);
    if(!book) return;
    titleinput.value = book.title;
    authorinput.value = book.author;
    pagesinput.value = book.pages;
    coverinput.value = book.cover;
    readinput.checked = book.read;
    openModal();
}

cDiv.addEventListener("click",(e)=>{
    const removeBtn = e.target.closest(".remove");
    if(removeBtn){
         let uid = removeBtn.closest(".book-card").dataset.id;
        deleteBook(uid);
        return;
    }

    const editBtn = e.target.closest(".edit");
    if(editBtn){
        const uid = editBtn.closest(".book-card").dataset.id;
        editBook(uid);
    }
});

let viewAll = document.querySelector(".view-all");

viewAll.addEventListener("click",()=>{
    displayAllBook(myLibrary);
});

let viewRead = document.querySelector(".view-read");

viewRead.addEventListener("click",()=>{
    const readArr = myLibrary.filter(book=>book.read);
    displayAllBook(readArr);
});

let viewUnread = document.querySelector(".view-unread");
viewUnread.addEventListener("click",()=>{
    const unArr = myLibrary.filter(book=>!book.read);
    displayAllBook(unArr);
});

let sortAz = document.querySelector(".sort-asc");
let sortZa = document.querySelector(".sort-des");

sortAz.addEventListener("click",()=>{
    myLibrary.sort((a,b)=>a.title.localeCompare(b.title));
    currSort = "az";
    displayAllBook(myLibrary);
});

sortZa.addEventListener("click",()=>{
    myLibrary.sort((a,b)=>b.title.localeCompare(a.title));
    currSort="za";
    displayAllBook(myLibrary);
});

const searchInput = document.querySelector(".hero-search input");

searchInput.addEventListener("input", () => {
    const text = searchInput.value.trim().toLowerCase();

    if (text === "") {
        displayAllBook(myLibrary);
        return;
    }

    const result = myLibrary.filter(book =>
        book.title.toLowerCase().includes(text)
    );

    displayAllBook(result);
});