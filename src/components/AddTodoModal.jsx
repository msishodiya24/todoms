import React, { useState, useEffect, useRef } from 'react';
import { X, Plus } from 'lucide-react';

const AddTodoModal = ({ isOpen, onClose, onAdd }) => {
    const [text, setText] = useState('');
    const inputRef = useRef(null);

    useEffect(() => {
        if (isOpen && inputRef.current) {
            inputRef.current.focus();
        }
    }, [isOpen]);

    const handleSubmit = (e) => {
        e.preventDefault();
        if (text.trim()) {
            onAdd(text);
            setText('');
            onClose();
        }
    };

    if (!isOpen) return null;

    return (
        <div
            style={{
                position: 'fixed',
                top: 0,
                left: 0,
                right: 0,
                bottom: 0,
                zIndex: 1000,
                display: 'flex',
                alignItems: 'flex-end',
                justifyContent: 'center',
            }}
        >
            {/* Backdrop */}
            <div
                onClick={onClose}
                style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    right: 0,
                    bottom: 0,
                    backgroundColor: 'rgba(0, 0, 0, 0.4)',
                    animation: 'fadeIn 0.3s ease forwards',
                }}
            />

            {/* Modal Content */}
            <div
                style={{
                    width: '100%',
                    maxWidth: '600px',
                    backgroundColor: 'var(--card-bg)',
                    borderTopLeftRadius: '20px',
                    borderTopRightRadius: '20px',
                    padding: '24px',
                    paddingBottom: '40px',
                    position: 'relative',
                    zIndex: 1001,
                    animation: 'slideUp 0.3s cubic-bezier(0.16, 1, 0.3, 1) forwards',
                    boxShadow: 'var(--shadow-md)',
                }}
            >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                    <h2 style={{ margin: 0, fontSize: '20px', fontWeight: '600' }}>New Task</h2>
                    <button
                        onClick={onClose}
                        style={{
                            padding: '8px',
                            borderRadius: '50%',
                            backgroundColor: '#F0F0F0',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center'
                        }}
                    >
                        <X size={20} color="var(--text-secondary)" />
                    </button>
                </div>

                <form onSubmit={handleSubmit}>
                    <input
                        ref={inputRef}
                        type="text"
                        placeholder="What needs to be done?"
                        value={text}
                        onChange={(e) => setText(e.target.value)}
                        style={{
                            width: '100%',
                            padding: '16px',
                            fontSize: '18px',
                            backgroundColor: 'var(--bg-color)',
                            borderRadius: 'var(--radius-md)',
                            marginBottom: '20px',
                            boxSizing: 'border-box',
                        }}
                    />
                    <button
                        type="submit"
                        style={{
                            width: '100%',
                            padding: '16px',
                            backgroundColor: 'var(--accent-color)',
                            color: 'white',
                            fontSize: '16px',
                            fontWeight: '600',
                            borderRadius: 'var(--radius-md)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            gap: '8px',
                            transition: 'transform 0.1s ease',
                        }}
                        onMouseDown={(e) => e.currentTarget.style.transform = 'scale(0.98)'}
                        onMouseUp={(e) => e.currentTarget.style.transform = 'scale(1)'}
                    >
                        <Plus size={20} />
                        Add Task
                    </button>
                </form>
            </div>
        </div>
    );
};

export default AddTodoModal;
