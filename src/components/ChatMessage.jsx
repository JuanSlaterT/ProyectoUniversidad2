import styled from 'styled-components';
import { Avatar } from '@mui/material';
import { Bot, User, Clock } from 'lucide-react';

const MessageContainer = styled.div`
  display: flex;
  gap: 8px;
  margin-bottom: 16px;
  align-items: flex-start;
  width: 100%;
  flex-direction: ${props => props.$isBot ? 'row' : 'row-reverse'};
  justify-content: ${props => props.$isBot ? 'flex-start' : 'flex-end'};
  margin-left: ${props => props.$isBot ? '0' : 'auto'};
  margin-right: 0;
`;

const Content = styled.div`
  display: flex;
  flex-direction: column;
  width: 97%;
  align-items: ${props => props.$isBot ? 'flex-start' : 'flex-end'};
`;

const MessageBubble = styled.div`
  background: ${props => props.$isBot ? 'linear-gradient(180deg, #f4f8ff 0%, #eef4fb 100%)' : 'linear-gradient(180deg, #0074de 0%, #0066cc 100%)'};
  color: ${props => props.$isBot ? '#1a1a1a' : '#ffffff'};
  padding: 12px 16px;
  border-radius: 16px;
  max-width: ${props => props.$isBot ? 'min(80%, 110ch)' : 'min(06, 110ch)'};
  display: inline-block;
  overflow-wrap: break-word;
  word-break: normal;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
  font-size: 14px;
  line-height: 1.5;
  white-space: ${props => props.$isBot ? 'pre-line' : 'normal'};
  position: relative;
  animation: fadeInUp 180ms ease-out;

  @keyframes fadeInUp {
    from { opacity: 0; transform: translateY(6px); }
    to { opacity: 1; transform: translateY(0); }
  }
`;

const StyledAvatar = styled(Avatar)`
  background: ${props => props.$isBot ? '#0066cc' : '#00897b'} !important;
  width: 36px !important;
  height: 36px !important;
  flex-shrink: 0;
  margin-left: ${props => props.$isBot ? '16px' : '0px'};
`;

const Meta = styled.div`
  display: flex;
  align-items: center;
  gap: 6px;
  color: ${props => props.$isBot ? '#667084' : 'rgba(255,255,255,0.85)'};
  opacity: 0.8;
  font-size: 11px;
  margin-top: 6px;
`;

function formatTime(ts) {
  if (!ts) return '';
  try {
    const date = new Date(ts);
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  } catch {
    return '';
  }
}

const ChatMessage = ({ message, isBot, timestamp }) => {
  return (
    <MessageContainer $isBot={isBot}>
      <StyledAvatar $isBot={isBot}>
        {isBot ? <Bot size={20} /> : <User size={20} />}
      </StyledAvatar>
      <Content $isBot={isBot}>
        <MessageBubble $isBot={isBot}>
          {message}
        </MessageBubble>
        <Meta $isBot={isBot}>
          <Clock size={12} /> {formatTime(timestamp)}
        </Meta>
      </Content>
    </MessageContainer>
  );
};

export default ChatMessage;
