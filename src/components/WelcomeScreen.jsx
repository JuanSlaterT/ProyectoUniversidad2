import styled from 'styled-components';
import { HelpCircle, Clock, Briefcase, Heart } from 'lucide-react';

const WelcomeContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 40px 20px;
  text-align: center;
  flex: 1;
  background: radial-gradient(800px 400px at 90% -10%, rgba(0, 102, 204, 0.06) 0%, rgba(0,0,0,0) 60%);
`;

const Title = styled.h1`
  font-size: 32px;
  font-weight: 600;
  color: #1a1a1a;
  margin-bottom: 12px;
`;

const Subtitle = styled.p`
  font-size: 16px;
  color: #666;
  margin-bottom: 40px;
  max-width: 500px;
`;

const SuggestionGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 16px;
  max-width: 800px;
  width: 100%;
`;

const SuggestionCard = styled.button`
  background: rgba(255, 255, 255, 0.9);
  border: 1px solid #e6eef8;
  border-radius: 14px;
  padding: 20px;
  text-align: left;
  cursor: pointer;
  transition: all 0.2s ease;
  display: flex;
  flex-direction: column;
  gap: 8px;
  box-shadow: 0 8px 22px rgba(0, 0, 0, 0.06);

  &:hover {
    border-color: #b9d8ff;
    box-shadow: 0 10px 26px rgba(0, 102, 204, 0.15);
    transform: translateY(-2px);
  }
`;

const IconWrapper = styled.div`
  color: #0066cc;
  margin-bottom: 8px;
  width: 36px;
  height: 36px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 10px;
  background: rgba(0, 102, 204, 0.08);
`;

const SuggestionTitle = styled.div`
  font-weight: 600;
  color: #1a1a1a;
  font-size: 14px;
  margin-bottom: 4px;
`;

const SuggestionText = styled.div`
  color: #666;
  font-size: 13px;
  line-height: 1.4;
`;

const WelcomeScreen = ({ onSuggestionClick }) => {
  const suggestions = [
    {
      icon: <Clock size={24} />,
      title: 'Vacaciones y Tiempo Libre',
      text: '¿Cuántos días de vacaciones tengo?',
      query: '¿Cuántos días de vacaciones tengo?'
    },
    {
      icon: <Heart size={24} />,
      title: 'Beneficios de Salud',
      text: '¿Qué beneficios de salud ofrece la empresa?',
      query: '¿Qué beneficios de salud ofrece la empresa?'
    },
    {
      icon: <Briefcase size={24} />,
      title: 'Trabajo Remoto',
      text: '¿Cuál es la política de trabajo remoto?',
      query: '¿Cuál es la política de trabajo remoto?'
    },
    {
      icon: <HelpCircle size={24} />,
      title: 'Contacto RRHH',
      text: '¿Cómo puedo contactar con recursos humanos?',
      query: '¿Cómo contacto con recursos humanos?'
    }
  ];

  return (
    <WelcomeContainer>
      <Title>Asistente Virtual de RRHH</Title>
      <Subtitle>
        Estoy aquí para ayudarte con preguntas sobre políticas, beneficios, vacaciones y más.
        Selecciona una pregunta común o escribe la tuya.
      </Subtitle>
      <SuggestionGrid>
        {suggestions.map((suggestion, index) => (
          <SuggestionCard
            key={index}
            onClick={() => onSuggestionClick(suggestion.query)}
          >
            <IconWrapper>{suggestion.icon}</IconWrapper>
            <SuggestionTitle>{suggestion.title}</SuggestionTitle>
            <SuggestionText>{suggestion.text}</SuggestionText>
          </SuggestionCard>
        ))}
      </SuggestionGrid>
    </WelcomeContainer>
  );
};

export default WelcomeScreen;
