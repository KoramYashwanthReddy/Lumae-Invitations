import { create } from 'zustand';
import { AIProviderType, getAIProvider } from '../services/aiProvider';

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
}

interface AIState {
  isWorkspaceOpen: boolean;
  providerType: AIProviderType;
  chatHistory: ChatMessage[];
  isGenerating: boolean;
  
  toggleWorkspace: () => void;
  setProviderType: (type: AIProviderType) => void;
  sendMessage: (content: string) => Promise<void>;
  clearHistory: () => void;
}

export const useAIStore = create<AIState>((set, get) => ({
  isWorkspaceOpen: false,
  providerType: 'OpenAI',
  chatHistory: [
    {
      id: 'init-msg',
      role: 'assistant',
      content: 'Hi! I am Lumae AI. How can I help you design today?',
      timestamp: new Date().toISOString()
    }
  ],
  isGenerating: false,

  toggleWorkspace: () => set(state => ({ isWorkspaceOpen: !state.isWorkspaceOpen })),
  
  setProviderType: (type) => set({ providerType: type }),

  sendMessage: async (content: string) => {
    const { providerType, chatHistory } = get();
    
    // 1. Add user message
    const userMsg: ChatMessage = {
      id: `usr-${Date.now()}`,
      role: 'user',
      content,
      timestamp: new Date().toISOString()
    };
    
    // 2. Add placeholder assistant message
    const assistantMsgId = `ast-${Date.now()}`;
    const initialAssistantMsg: ChatMessage = {
      id: assistantMsgId,
      role: 'assistant',
      content: '',
      timestamp: new Date().toISOString()
    };

    set({ 
      chatHistory: [...chatHistory, userMsg, initialAssistantMsg],
      isGenerating: true 
    });

    try {
      const provider = getAIProvider(providerType);
      
      await provider.streamText(content, (chunk) => {
        // Stream the chunk into the exact message
        set(state => {
          const newHistory = [...state.chatHistory];
          const target = newHistory.find(m => m.id === assistantMsgId);
          if (target) {
            target.content += chunk;
          }
          return { chatHistory: newHistory };
        });
      });
      
    } catch (error) {
      console.error(error);
      set(state => {
        const newHistory = [...state.chatHistory];
        const target = newHistory.find(m => m.id === assistantMsgId);
        if (target) {
          target.content = "I'm sorry, I encountered an error connecting to the AI provider.";
        }
        return { chatHistory: newHistory };
      });
    } finally {
      set({ isGenerating: false });
    }
  },
  
  clearHistory: () => set({ 
    chatHistory: [{
      id: 'init-msg',
      role: 'assistant',
      content: 'Conversation cleared. What shall we design next?',
      timestamp: new Date().toISOString()
    }] 
  })
}));
