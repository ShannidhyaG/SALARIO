
import { useState, useCallback } from 'react';
import { ChatMessage, Employee, User } from '../types';
import { geminiService } from '../services/geminiService';

interface ChatActions {
  onOpenAddEmployee: () => void;
  onNavigate: (tab: string) => void;
}

export const useChatLogic = (user: User | Employee, employees: Employee[], actions: ChatActions) => {
  const isAdmin = (user as User).role === 'admin';
  const username = isAdmin ? (user as User).username : (user as Employee).fullName;

  const [messages, setMessages] = useState<ChatMessage[]>([
    { 
      role: 'model', 
      text: `Hello ${username}! How can I help you today?` 
    }
  ]);
  const [isLoading, setIsLoading] = useState(false);

  const processMessage = useCallback(async (input: string) => {
    setIsLoading(true);
    try {
      const aiResponse = await geminiService.getChatResponse(
        input, 
        employees, 
        isAdmin, 
        !isAdmin ? (user as Employee).id : undefined
      );
      setMessages(prev => [...prev, { role: 'model', text: aiResponse }]);
    } catch (err) {
      setMessages(prev => [...prev, { role: 'model', text: "I'm having trouble responding right now. Please try again later." }]);
    }
    setIsLoading(false);
  }, [user, employees, isAdmin]);

  const sendMessage = async (text: string) => {
    if (!text.trim()) return;
    setMessages(prev => [...prev, { role: 'user', text }]);
    await processMessage(text);
  };

  return {
    messages,
    sendMessage,
    isLoading
  };
};
