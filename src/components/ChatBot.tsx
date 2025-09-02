import React, { useState, useRef, useEffect } from 'react';
import styled from 'styled-components';
import axios from 'axios';
import { ChatMessage } from './ChatMessage';
import { SqlQueryInfo } from './SqlQueryInfo';

// Types
export interface QueryInfo {
  sql: string;
  reasoning: string;
  hasError: boolean;
  error: string | null;
  resultCount: number;
}

export interface ChatResponse {
  success: boolean;
  question: string;
  answer: string;
  metadata: {
    iterations: number;
    queriesExecuted: number;
    queries: QueryInfo[];
  };
}

// Styled components
const ChatContainer = styled.div`
  display: flex;
  flex-direction: column;
  max-width: 900px;
  margin: 0 auto;
  height: 100vh;
  padding: 20px;
  box-sizing: border-box;
  background-color: #f5f5f5;
  border-radius: 10px;
  box-shadow: 0 0 10px rgba(0, 0, 0, 0.1);
`;

const ChatHeader = styled.div`
  text-align: center;
  margin-bottom: 20px;
  border-bottom: 1px solid #ddd;
  padding-bottom: 15px;
`;

const ChatTitle = styled.h1`
  color: #333;
  margin: 0;
  font-size: 24px;
`;

const ChatSubtitle = styled.p`
  color: #666;
  margin: 5px 0 0;
`;

const MessagesContainer = styled.div`
  flex: 1;
  overflow-y: auto;
  padding: 10px;
  margin-bottom: 20px;
  border-radius: 8px;
  background-color: white;
  box-shadow: inset 0 0 5px rgba(0, 0, 0, 0.05);
`;

const InputContainer = styled.form`
  display: flex;
  gap: 10px;
`;

const Input = styled.input`
  flex: 1;
  padding: 12px;
  border: 1px solid #ddd;
  border-radius: 4px;
  font-size: 16px;
  outline: none;
  transition: border-color 0.2s;

  &:focus {
    border-color: #4a90e2;
  }
`;

const SendButton = styled.button`
  padding: 12px 20px;
  background-color: #4a90e2;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-size: 16px;
  font-weight: 500;
  transition: background-color 0.2s;

  &:hover {
    background-color: #3a7cd0;
  }

  &:disabled {
    background-color: #ccc;
    cursor: not-allowed;
  }
`;

const LoadingIndicator = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 10px 0;
  color: #666;
`;

const ChatBot: React.FC = () => {
  const [messages, setMessages] = useState<Array<{type: 'user' | 'bot', content: string, queries?: QueryInfo[]}>>(
    [{ type: 'bot', content: '¡Hola! Soy un chatbot SQL. Puedes preguntarme sobre tu base de datos.' }]
  );
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userQuestion = input.trim();
    setMessages([...messages, { type: 'user', content: userQuestion }]);
    setInput('');
    setIsLoading(true);

    try {
      const response = await axios.post<ChatResponse>('http://localhost:3000/api/ask', {
        question: userQuestion,
      });

      const { answer, metadata } = response.data;
      
      setMessages(prev => [
        ...prev, 
        { 
          type: 'bot', 
          content: answer,
          queries: metadata.queries 
        }
      ]);
    } catch (error) {
      console.error('Error al enviar la pregunta:', error);
      setMessages(prev => [
        ...prev, 
        { 
          type: 'bot', 
          content: 'Lo siento, ocurrió un error al procesar tu pregunta. Por favor, inténtalo de nuevo.'
        }
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <ChatContainer>
      <ChatHeader>
        <ChatTitle>SQL Chat Bot</ChatTitle>
        <ChatSubtitle>Consulta tu base de datos en lenguaje natural</ChatSubtitle>
      </ChatHeader>
      
      <MessagesContainer>
        {messages.map((message, index) => (
          <div key={index}>
            <ChatMessage type={message.type} content={message.content} />
            {message.queries && message.queries.length > 0 && (
              <SqlQueryInfo queries={message.queries} />
            )}
          </div>
        ))}
        {isLoading && (
          <LoadingIndicator>
            Pensando...
          </LoadingIndicator>
        )}
        <div ref={messagesEndRef} />
      </MessagesContainer>
      
      <InputContainer onSubmit={handleSubmit}>
        <Input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Haz una pregunta sobre tu base de datos..."
          disabled={isLoading}
        />
        <SendButton type="submit" disabled={isLoading || !input.trim()}>
          Enviar
        </SendButton>
      </InputContainer>
    </ChatContainer>
  );
};

export default ChatBot;
