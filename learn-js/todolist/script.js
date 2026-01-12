// Ambil elemen dari DOM
const todoInput = document.getElementById("todoInput");
const addBtn = document.getElementById("addBtn");
const todoList = document.getElementById("todoList");

//Ambil data todo dari localStorage (jika ada)
let todos = JSON.parse(localStorage.getItem("todos")) || [];

//Render todo ke halaman
function renderTodos() {
  todoList.innerHTML = "";

  //loop semua todo
  todos.forEach((todo, index) => {
    //buat elemen li
    const li = document.createElement("li");
    li.textContent = todo.text;

    //Jika status selesai
    if (todo.done) {
      li.classList.add("done");
    }

    li.addEventListener("click", () => {
      todos[index].done = !todos[index].done;
      localStorage.setItem("todos", JSON.stringify(todos));
      renderTodos();
    });

    // Tombol hapus
    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "X";

    deleteBtn.addEventListener("click", (e) => {
      e.stopPropagation(); // Biar tidak ikut toggle done
      todos.splice(index, 1);
      saveTodos();
      renderTodos();
    });

    li.appendChild(deleteBtn);
    todoList.appendChild(li);
  });
}

// Simpan ke localStorage
function saveTodos() {
  localStorage.setItem("todos", JSON.stringify(todos));
}

// Event klik tambah todo
addBtn.addEventListener("click", () => {
  const text = todoInput.value.trim();

  if (text === "") {
    alert("Todo tidak boleh kosong!");
    return;
  }

  // Tambah todo baru
  todos.push({
    text: text,
    done: false,
  });

  todoInput.value = "";
  saveTodos();
  renderTodos();
});

// Render pertama kali saat halaman dibuka
renderTodos();
