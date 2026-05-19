function TodoList({ todos, deleteTodo }) {
  return (
    <div>
      {todos.length === 0 ? (
        <p className="empty">No todos found</p>
      ) : (
        todos.map(todo => (
          <div className="todo" key={todo.id}>
            <span>{todo.title}</span>
            <button onClick={() => deleteTodo(todo.id)}>Delete</button>
          </div>
        ))
      )}
    </div>
  );
}

export default TodoList;