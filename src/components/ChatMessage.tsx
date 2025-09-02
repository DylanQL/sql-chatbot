import React from 'react';
import styled from 'styled-components';

interface ChatMessageProps {
  type: 'user' | 'bot';
  content: string;
}

const MessageContainer = styled.div<{ isUser: boolean }>`
  display: flex;
  margin-bottom: 15px;
  justify-content: ${(props) => (props.isUser ? 'flex-end' : 'flex-start')};
`;

const MessageBubble = styled.div<{ isUser: boolean }>`
  max-width: 70%;
  padding: 12px 16px;
  border-radius: 18px;
  background-color: ${(props) => (props.isUser ? '#4a90e2' : '#f0f0f0')};
  color: ${(props) => (props.isUser ? 'white' : '#333')};
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.1);
  word-wrap: break-word;
  white-space: pre-wrap;
`;

const Avatar = styled.div<{ isUser: boolean }>`
  width: 36px;
  height: 36px;
  border-radius: 50%;
  background-color: ${(props) => (props.isUser ? '#2a5298' : '#e2e2e2')};
  margin: ${(props) => (props.isUser ? '0 0 0 10px' : '0 10px 0 0')};
  display: flex;
  align-items: center;
  justify-content: center;
  color: ${(props) => (props.isUser ? 'white' : '#666')};
  font-weight: bold;
`;

export const ChatMessage: React.FC<ChatMessageProps> = ({ type, content }) => {
  const isUser = type === 'user';
  
  return (
    <MessageContainer isUser={isUser}>
      {!isUser && <Avatar isUser={isUser}>DB</Avatar>}
      <MessageBubble isUser={isUser}>{content}</MessageBubble>
      {isUser && <Avatar isUser={isUser}>TÚ</Avatar>}
    </MessageContainer>
  );
};
