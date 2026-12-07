export type AIProviderType = 'OpenAI' | 'Anthropic' | 'Gemini';

export interface AIProvider {
  type: AIProviderType;
  streamText(prompt: string, onChunk: (chunk: string) => void): Promise<string>;
}

// A highly realistic simulator for local development without exposing API keys
export class MockAIProvider implements AIProvider {
  type: AIProviderType;
  
  constructor(type: AIProviderType) {
    this.type = type;
  }

  async streamText(prompt: string, onChunk: (chunk: string) => void): Promise<string> {
    return new Promise((resolve) => {
      let fullResponse = '';
      
      // Basic intent matching for our simulated responses
      if (prompt.toLowerCase().includes('rewrite') || prompt.toLowerCase().includes('professional')) {
        fullResponse = "Here is a refined version of your text to ensure a highly professional and polished tone, suitable for any corporate presentation.";
      } else if (prompt.toLowerCase().includes('shorten')) {
        fullResponse = "This is a concise, shortened version of the text.";
      } else if (prompt.toLowerCase().includes('headline')) {
        fullResponse = "✨ Elevate Your Next Event With Stunning Designs ✨";
      } else {
        fullResponse = `Based on your request "${prompt.substring(0, 30)}...", I recommend focusing on clear typography and high-contrast color palettes. Let me know if you want me to automatically adjust your layout!`;
      }

      // Simulate network latency before first byte
      setTimeout(() => {
        const words = fullResponse.split(' ');
        let i = 0;
        
        // Simulate streaming tokens
        const interval = setInterval(() => {
          if (i < words.length) {
            const chunk = words[i] + ' ';
            onChunk(chunk);
            i++;
          } else {
            clearInterval(interval);
            resolve(fullResponse);
          }
        }, 50); // 50ms per word
      }, 600); // 600ms latency
    });
  }
}

// Factory export for the currently selected provider
export const getAIProvider = (type: AIProviderType = 'OpenAI'): AIProvider => {
  // In a real app with a backend, this would swap between actual SDK wrappers.
  return new MockAIProvider(type);
};
