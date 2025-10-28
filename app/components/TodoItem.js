'use client';

import { useState } from 'react';

export default function TodoItem({ todo, onToggleTodo, onDeleteTodo, onEditTodo }) {
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(todo.text);

  const handleEditSubmit = (e) => {
    e.preventDefault();
    if (editText.trim() !== '') {
      onEditTodo(todo.id, editText);
      setIsEditing(false);
    }
  };

  return (
    <li className="flex items-center justify-between py-3 border-b border-gray-200">
      {isEditing ? (
        <form onClick={handleEditSubmit} className="flex-grow flex gap-2">
          <input
            type="text"
            value={editText}
            onChange={(e) => setEditText(e.target.value)}
            className="flex-grow border rounded-lg px-3 py-1 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <button
            type="submit"
            className="bg-green-500 text-white px-4 py-1 rounded-lg hover:bg-green-600 transition-colors"
          >
            Save
          </button>
        </form>
      ) : (
        <>
          <div className="flex items-center gap-3 flex-grow">
            <input
              type="checkbox"
              checked={todo.completed}
              onChange={() => onToggleTodo(todo.id)}
              className="h-5 w-5 text-blue-500 rounded"
            />
            <span
              className={`flex-grow cursor-pointer ${
                todo.completed ? 'line-through text-gray-400' : 'text-gray-800'
              }`}
              onClick={() => setIsEditing(true)}
            >
              {todo.text}
            </span>
          </div>
          <button
            onClick={() => onDeleteTodo(todo.id)}
            className="bg-red-500 text-white px-4 py-1 rounded-lg hover:bg-red-600 transition-colors"
          >
            Delete
          </button>
        </>
      )}
    </li>
  );
}