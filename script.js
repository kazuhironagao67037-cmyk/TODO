document.addEventListener('DOMContentLoaded', () => {
    const todoInput = document.getElementById('todo-input');
    const addButton = document.getElementById('add-button');
    const todoList = document.getElementById('todo-list');

    let todos = JSON.parse(localStorage.getItem('todos')) || [];

    // タスクをレンダリングする関数
    function renderTodos() {
        todoList.innerHTML = ''; // 一度リストをクリア
        todos.forEach((todo, index) => {
            const listItem = document.createElement('li');
            listItem.className = todo.completed ? 'completed' : '';
            listItem.dataset.index = index; // インデックスをデータ属性として保持

            const todoText = document.createElement('span');
            todoText.textContent = todo.text;
            todoText.addEventListener('click', () => toggleComplete(index)); // クリックで完了/未完了

            const deleteButton = document.createElement('button');
            deleteButton.textContent = '削除';
            deleteButton.addEventListener('click', () => deleteTodo(index));

            listItem.appendChild(todoText);
            listItem.appendChild(deleteButton);
            todoList.appendChild(listItem);
        });
        saveTodos(); // 変更があったらlocalStorageに保存
    }

    // タスクを追加する関数
    function addTodo() {
        const todoText = todoInput.value.trim();
        if (todoText !== '') {
            todos.push({ text: todoText, completed: false });
            todoInput.value = '';
            renderTodos();
        }
    }

    // タスクを削除する関数
    function deleteTodo(index) {
        todos.splice(index, 1);
        renderTodos();
    }

    // タスクの完了/未完了を切り替える関数
    function toggleComplete(index) {
        todos[index].completed = !todos[index].completed;
        renderTodos();
    }

    // todos配列をlocalStorageに保存する関数
    function saveTodos() {
        localStorage.setItem('todos', JSON.stringify(todos));
    }

    // イベントリスナー
    addButton.addEventListener('click', addTodo);
    todoInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            addTodo();
        }
    });

    // 初期表示時にタスクをレンダリング
    renderTodos();
});