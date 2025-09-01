import React from 'react'

export default function Todo({ todo, index, toggleComplete, deleteTodo }) {
  return (
    <li
      className={`flex justify-between items-center bg-white p-2 rounded shadow mb-2 ${
        todo.completed ? 'line-through text-gray-400' : ''
      }`}
    >
      <span onClick={() => toggleComplete(index)} className="cursor-pointer flex-1">
        {todo.text}
      </span>
      <button onClick={() => deleteTodo(index)} className="text-red-500 px-2">
        ✕
      </button>
    </li>
  )
}
