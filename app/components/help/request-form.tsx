'use client';

import type React from 'react';

import { useState, useRef, useEffect } from 'react';
import styles from './request-form.module.css';
import { useLanguage } from '../language-provider';

interface CommandExample {
    pattern: string;
    description: string;
    example: string;
    validation?: string;
    transformation?: string;
    note?: string;
}

interface RequestFormProps {
    commands: Record<string, CommandExample>;
}

export default function RequestForm({ commands }: RequestFormProps) {
     const { t } = useLanguage();
    const [message, setMessage] = useState('');
    const [suggestions, setSuggestions] = useState<string[]>([]);
    const [cursorPosition, setCursorPosition] = useState(0);
    const textareaRef = useRef<HTMLTextAreaElement>(null);
    const [name, setName] = useState<string>(''); // Default number, should be configurable

    // Handle message change and track cursor position
    const handleMessageChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
        setMessage(e.target.value);
        setCursorPosition(e.target.selectionStart || 0);
    };

    // Update cursor position when clicking in textarea
    const handleClick = () => {
        if (textareaRef.current) {
            setCursorPosition(textareaRef.current.selectionStart || 0);
        }
    };

    // Update cursor position when using keyboard in textarea
    const handleKeyUp = () => {
        if (textareaRef.current) {
            setCursorPosition(textareaRef.current.selectionStart || 0);
        }
    };

    // Check for command suggestions based on current text
    useEffect(() => {
        const words = message.slice(0, cursorPosition).split(' ');
        const currentWord = words[words.length - 1];

        if (currentWord.startsWith('@')) {
            // Get command suggestions
            const commandPrefix = currentWord.toLowerCase().slice(1);
            const matchingCommands = Object.keys(commands)
                .filter((cmd) => {
                    const commandName = cmd.toLowerCase();
                    return (
                        commandName.startsWith(commandPrefix) ||
                        commandName.includes(commandPrefix) ||
                        commands[cmd].pattern.toLowerCase().includes(commandPrefix)
                    );
                })
                .map((cmd) => {
                    // Extract the command pattern without parameters
                    const pattern = commands[cmd].pattern;
                    const baseCommand = pattern.split('[')[0].split('(')[0].trim();
                    return baseCommand;
                });

            setSuggestions(matchingCommands);
        } else {
            setSuggestions([]);
        }
    }, [message, cursorPosition, commands]);

    // Insert a command at cursor position
    const insertCommand = (command: string) => {
        if (textareaRef.current) {
            const beforeCursor = message.slice(0, cursorPosition);
            const afterCursor = message.slice(cursorPosition);

            // Find the word being typed
            // const words = beforeCursor.split(' ');
            const lastWordIndex = beforeCursor.lastIndexOf(' ') + 1;

            // Replace the current word with the command
            const newMessage = beforeCursor.slice(0, lastWordIndex) + command + ' ' + afterCursor;
            setMessage(newMessage);

            // Set cursor position after the inserted command
            const newPosition = lastWordIndex + command.length + 1;

            // Need to wait for state update before setting selection
            setTimeout(() => {
                if (textareaRef.current) {
                    textareaRef.current.focus();
                    textareaRef.current.setSelectionRange(newPosition, newPosition);
                    setCursorPosition(newPosition);
                }
            }, 0);

            // Clear suggestions
            setSuggestions([]);
        }
    };

    // Handle form submission
    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        // Validate message (optional)
        if (message.trim() === '') {
            alert('Please enter a message before submitting.');
            return;
        }

        // Redirect to WhatsApp with the message
        const encodedMessage = encodeURIComponent(message);
        window.open(`https://wa.me?text=*Name*: ${name}\n\n${encodedMessage}`, '_blank');
    };

    return (
        <div className={styles.formContainer}>
            <h2>{t('help.submit_request')}</h2>
            <p>{t('help.how_can_we_assist')}</p>

            <form onSubmit={handleSubmit}>
                <div className={styles.formGroup}>
                    <label htmlFor="name">{t('help.your_name')}:</label>
                    <input
                        type="text"
                        id="name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder={t('help.enter_your_name')}
                        className={styles.input}
                    />
                </div>

                <div className={styles.formGroup}>
                    <label htmlFor="message">{t('help.your_message')}:</label>
                    <div className={styles.textareaContainer}>
                        <textarea
                            ref={textareaRef}
                            id="message"
                            value={message}
                            onChange={handleMessageChange}
                            onClick={handleClick}
                            onKeyUp={handleKeyUp}
                            placeholder={t('help.type_available_commands')}
                            className={styles.textarea}
                            rows={6}
                        />

                        {suggestions.length > 0 && (
                            <div className={styles.suggestions}>
                                {suggestions.map((suggestion, index) => (
                                    <button
                                        key={index}
                                        type="button"
                                        className={styles.suggestionItem}
                                        onClick={() => insertCommand(suggestion)}
                                    >
                                        {suggestion}
                                    </button>
                                ))}
                            </div>
                        )}
                    </div>
                </div>

                <div className={styles.commandTips}>
                    <h3>{t('help.quick_tips')}:</h3>
                    <ul>
                        <li>
                            {t('help.use')} <code>@product: P-XXX-NNN-XN-000</code> {t('help.specify_product')}
                        </li>
                        <li>
                            {t('help.use')} <code>@help</code> {t('help.get_assistance')}
                        </li>
                    </ul>
                </div>

                <button type="submit" className={styles.submitButton}>
                    {t('help.chat_with_us')}
                </button>
            </form>

        </div>
    );
}
