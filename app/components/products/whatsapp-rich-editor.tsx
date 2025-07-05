'use client';

import { useState, useRef } from 'react';
import styles from './whatsapp-rich-editor.module.css';
import { useLanguage } from '../language-provider';

interface WhatsAppRichEditorProps {
    value: string;
    onChange: (value: string) => void;
    placeholder: string;
    error?: boolean;
    rows?: number;
}

export default function WhatsAppRichEditor({
    value,
    onChange,
    placeholder = 'Enter text...',
    error = false,
    rows = 5,
}: WhatsAppRichEditorProps) {
    const { t } = useLanguage();
    const [showPreview, setShowPreview] = useState(false);
    const editorRef = useRef<HTMLTextAreaElement>(null);

    // Format options
    const formatOptions = [
        { name: 'Bold', prefix: '*', suffix: '*', icon: 'B' },
        { name: 'Italic', prefix: '_', suffix: '_', icon: 'I' },
        { name: 'Strikethrough', prefix: '~', suffix: '~', icon: 'S' },
        { name: 'Monospace', prefix: '```', suffix: '```', icon: 'M' },
        { name: 'Heading', prefix: '*_', suffix: '_*', icon: 'H' },
        { name: 'Bullet List', prefix: '• ', suffix: '', icon: '•' },
        { name: 'Number List', prefix: '1. ', suffix: '', icon: '1.' },
    ];

    // Apply formatting to selected text
    const applyFormatting = (prefix: string, suffix: string) => {
        if (!editorRef.current) return;

        const textarea = editorRef.current;
        const start = textarea.selectionStart;
        const end = textarea.selectionEnd;
        const selectedText = value.substring(start, end);

        // If no text is selected, insert formatting with cursor in the middle
        if (start === end) {
            const newText = value.substring(0, start) + prefix + suffix + value.substring(end);
            onChange(newText);

            // Set cursor position between prefix and suffix
            setTimeout(() => {
                textarea.focus();
                textarea.selectionStart = start + prefix.length;
                textarea.selectionEnd = start + prefix.length;
            }, 0);
        } else {
            // Apply formatting to selected text
            const newText =
                value.substring(0, start) + prefix + selectedText + suffix + value.substring(end);
            onChange(newText);

            // Maintain selection with formatting
            setTimeout(() => {
                textarea.focus();
                textarea.selectionStart = start + prefix.length;
                textarea.selectionEnd = start + prefix.length + selectedText.length;
            }, 0);
        }
    };

    // Apply list formatting to each line
    const applyListFormatting = (prefix: string) => {
        if (!editorRef.current) return;

        const textarea = editorRef.current;
        const start = textarea.selectionStart;
        const end = textarea.selectionEnd;

        // Get the selected text or the current line if no selection
        let selectedText = value.substring(start, end);
        if (start === end) {
            // Find the beginning and end of the current line
            const beforeCursor = value.substring(0, start);
            const afterCursor = value.substring(end);

            const lastNewlineBeforeCursor = beforeCursor.lastIndexOf('\n');
            const nextNewlineAfterCursor = afterCursor.indexOf('\n');

            const lineStart = lastNewlineBeforeCursor === -1 ? 0 : lastNewlineBeforeCursor + 1;
            const lineEnd =
                nextNewlineAfterCursor === -1 ? value.length : start + nextNewlineAfterCursor;

            selectedText = value.substring(lineStart, lineEnd);

            // Apply formatting to the current line
            const newText =
                value.substring(0, lineStart) + prefix + selectedText + value.substring(lineEnd);
            onChange(newText);

            // Set cursor position after the prefix
            setTimeout(() => {
                textarea.focus();
                textarea.selectionStart = lineStart + prefix.length;
                textarea.selectionEnd = lineStart + prefix.length;
            }, 0);
        } else {
            // Apply formatting to each line in the selection
            const number = Number(prefix);
            const isNumeric = !isNaN(number) && isFinite(number);
            const lines = selectedText.split('\n');
            const formattedLines = lines.map(
                (line, index) => `${isNumeric ? `${Number(prefix) + index}. ` : prefix}` + line
            );
            const formattedText = formattedLines.join('\n');

            const newText = value.substring(0, start) + formattedText + value.substring(end);
            onChange(newText);

            // Maintain selection with formatting
            setTimeout(() => {
                textarea.focus();
                textarea.selectionStart = start;
                textarea.selectionEnd = start + formattedText.length;
            }, 0);
        }
    };

    // Handle formatting button click
    const handleFormat = (prefix: string, suffix: string, isList = false) => {
        if (isList) {
            applyListFormatting(prefix);
        } else {
            applyFormatting(prefix, suffix);
        }
    };

    // Format WhatsApp text for preview
    const formatWhatsAppText = (text: string) => {
        if (!text) return '';

        // Replace WhatsApp formatting with HTML
        let formattedText = text
            // Bold
            .replace(/\*(.*?)\*/g, '<strong>$1</strong>')
            // Italic
            .replace(/_(.*?)_/g, '<em>$1</em>')
            // Strikethrough
            .replace(/~(.*?)~/g, '<del>$1</del>')
            // Monospace
            .replace(/```(.*?)```/g, '<code>$1</code>')
            // Bullet lists
            .replace(/^• (.*)$/gm, '<li>$1</li>')
            // Numbered lists
            .replace(/^\d+\. (.*)$/gm, '<li>$1</li>');

        // Wrap lists in <ul> or <ol>
        if (formattedText.includes('<li>')) {
            formattedText = formattedText.replace(/<li>.*?<\/li>/g, (match) => {
                if (text.match(/^\d+\. /m)) {
                    return `<ol>${match}</ol>`;
                }
                return `<ul>${match}</ul>`;
            });
        }

        // Replace newlines with <br>
        formattedText = formattedText.replace(/\n/g, '<br>');

        return formattedText;
    };

    return (
        <div className={`${styles.richEditor} ${error ? styles.error : ''}`}>
            <div className={styles.toolbar}>
                {formatOptions.map((option, index) => (
                    <button
                        key={index}
                        type="button"
                        className={styles.toolbarButton}
                        title={option.name}
                        onClick={() =>
                            handleFormat(option.prefix, option.suffix, option.name.includes('List'))
                        }
                    >
                        {option.icon}
                    </button>
                ))}
                <button
                    type="button"
                    className={`${styles.toolbarButton} ${styles.previewToolbarButton} ${
                        showPreview ? styles.active : ''
                    }`}
                    title={t('preview')}
                    onClick={() => setShowPreview(!showPreview)}
                >
                    👁️
                </button>
            </div>

            {showPreview ? (
                <div
                    className={styles.preview}
                    dangerouslySetInnerHTML={{ __html: formatWhatsAppText(value) }}
                />
            ) : (
                <textarea
                    ref={editorRef}
                    value={value}
                    onChange={(e) => onChange(e.target.value)}
                    placeholder={placeholder}
                    rows={rows}
                    className={styles.editor}
                    maxLength={700}
                    minLength={10}
                />
            )}

            <div className={styles.formatHelp}>{t('whatsapp_styling_help')}</div>
        </div>
    );
}
