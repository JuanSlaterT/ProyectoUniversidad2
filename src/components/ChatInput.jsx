import { useState } from 'react';
import styled from 'styled-components';
import { TextField, IconButton, CircularProgress } from '@mui/material';
import { Send, Paperclip, Mic } from 'lucide-react';

const InputContainer = styled.div`
  display: flex;
  gap: 8px;
  padding: 16px;
  background: #ffffff;
  border-top: 1px solid #e0e0e0;
  align-items: flex-end;
  box-shadow: 0 -6px 18px rgba(0, 0, 0, 0.04);
`;

const StyledTextField = styled(TextField)`
  flex: 1;

  & .MuiOutlinedInput-root {
    border-radius: 24px;
    background: #f5f7fb;

    & fieldset {
      border-color: transparent;
    }

    &:hover fieldset {
      border-color: #b3d4ff;
    }

    &.Mui-focused fieldset {
      border-color: #0066cc;
      box-shadow: 0 0 0 3px rgba(0, 102, 204, 0.15);
    }
  }
`;

const SendButton = styled(IconButton)`
  background: #0066cc !important;
  color: white !important;
  width: 48px;
  height: 48px;
  box-shadow: 0 8px 18px rgba(0, 102, 204, 0.25);

  &:hover {
    background: #0052a3 !important;
  }

  &:disabled {
    background: #cccccc !important;
    box-shadow: none;
  }
`;

const GhostButton = styled(IconButton)`
  width: 44px;
  height: 44px;
  border-radius: 50%;
  color: #5f6c7b !important;

  &:hover {
    background: #eef4fb !important;
  }
`;

const ChatInput = ({ onSendMessage, disabled }) => {
  const [message, setMessage] = useState('');

  const handleSend = () => {
    if (message.trim() && !disabled) {
      onSendMessage(message.trim());
      setMessage('');
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <InputContainer>
      <GhostButton aria-label="Adjuntar archivo" title="Adjuntar archivo" onClick={() => {}}>
        <Paperclip size={18} />
      </GhostButton>
      <StyledTextField
        fullWidth
        multiline
        maxRows={4}
        placeholder="Escribe tu pregunta aquí..."
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        onKeyPress={handleKeyPress}
        disabled={disabled}
        variant="outlined"
      />
      <GhostButton aria-label="Grabar audio" title="Grabar audio" onClick={() => {}} disabled={disabled}>
        <Mic size={18} />
      </GhostButton>
      <SendButton
        onClick={handleSend}
        disabled={disabled || !message.trim()}
      >
        {disabled ? <CircularProgress size={24} color="inherit" /> : <Send size={20} />}
      </SendButton>
    </InputContainer>
  );
};

export default ChatInput;
