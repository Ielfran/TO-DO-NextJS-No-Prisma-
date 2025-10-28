import TodoItem from './TodoItem';

export default function TodoList({ todos, onToggleTodo, onDeleteTodo, onEditTodo }) {
  return (
    <ul className="bg-white rounded-lg shadow-md p-4">
      {todos.length === 0 ? (
        <li className="text-center text-gray-500 py-4">No todos yet</li>
      ) : (
        todos.map((todo) => (
          <TodoItem
            key={todo.id}
            todo={todo}
            onToggleTodo={onToggleTodo}
            onDeleteTodo={onDeleteTodo}
            onEditTodo={onEditTodo}
          />
        ))
      )}
    </ul>
  );
}