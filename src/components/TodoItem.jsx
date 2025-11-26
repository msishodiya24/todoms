import React from 'react';
import { Check, Trash2 } from 'lucide-react';

const TodoItem = ({ todo, onToggle, onDelete }) => {
    return (
        <div
            className={`todo-item ${todo.completed ? 'completed' : ''}`}
            style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '16px',
                marginBottom: '12px',
                backgroundColor: 'var(--card-bg)',
                borderRadius: 'var(--radius-md)',
                boxShadow: 'var(--shadow-sm)',
                transition: 'all 0.3s ease',
                animation: 'scaleIn 0.3s ease forwards',
                opacity: todo.completed ? 0.6 : 1,
            }}
        >
            <div
                onClick={() => onToggle(todo.id)}
                style={{
                    display: 'flex',
                    alignItems: 'center',
                    cursor: 'pointer',
                    flex: 1,
                }}
            >
                <div
                    style={{
                        width: '24px',
                        height: '24px',
                        borderRadius: '50%',
                        border: `2px solid ${todo.completed ? 'var(--accent-color)' : '#E0E0E0'}`,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        marginRight: '12px',
                        backgroundColor: todo.completed ? 'var(--accent-color)' : 'transparent',
                        transition: 'all 0.2s ease',
                    }}
                >
                    {todo.completed && <Check size={14} color="white" />}
                </div>
                <span
                    style={{
                        fontSize: '16px',
                        textDecoration: todo.completed ? 'line-through' : 'none',
                        color: todo.completed ? 'var(--text-secondary)' : 'var(--text-primary)',
                        transition: 'all 0.2s ease',
                    }}
                >
                    {todo.text}
                </span>
            </div>

            <button
                onClick={() => onDelete(todo.id)}
                style={{
                    color: 'var(--text-secondary)',
                    padding: '8px',
                    borderRadius: '50%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                }}
                onMouseEnter={(e) => e.currentTarget.style.color = 'var(--danger-color)'}
                onMouseLeave={(e) => e.currentTarget.style.color = 'var(--text-secondary)'}
            >
                <Trash2 size={18} />
            </button>
        </div>
    );
};

export default TodoItem;
