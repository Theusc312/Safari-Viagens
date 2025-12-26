import { GoogleGenAI, Chat, Type } from "@google/genai";
import { POPULAR_PACKAGES } from '../constants';

const apiKey = process.env.API_KEY || '';
const ai = new GoogleGenAI({ apiKey });

// Construct a context string from the available packages
const packageContext = POPULAR_PACKAGES.map(pkg => 
  `- ${pkg.title} em ${pkg.location}: R$ ${pkg.price} (Original: R$ ${pkg.originalPrice}). ${pkg.days} dias. Inclui: ${pkg.amenities.join(', ')}.`
).join('\n');

const systemInstruction = `
Você é o assistente virtual inteligente da "Safari Viagens BHZ", uma agência de viagens premium focada em experiências inesquecíveis.
Seu tom deve ser amigável, profissional e entusiasta (mas não exagerado).
O nome da agência é "Safari Viagens BHZ".

Você tem acesso aos seguintes pacotes promocionais atuais:
${packageContext}

Diretrizes:
1. Se o usuário perguntar sobre pacotes, use as informações acima para recomendar opções.
2. Se o usuário perguntar sobre destinos não listados, use seu conhecimento geral para dar dicas turísticas, mas avise que precisaria consultar disponibilidade personalizada com um agente humano.
3. Tente sempre fechar a venda ou direcionar o usuário para o botão de "Comprar".
4. Responda de forma concisa, idealmente em menos de 3 parágrafos curtos.
5. Se perguntarem sobre formas de pagamento, diga que aceitamos PIX, Cartão de Crédito em até 12x sem juros e Boleto Parcelado.
`;

let chatSession: Chat | null = null;

export const getChatResponse = async (userMessage: string): Promise<string> => {
  try {
    if (!chatSession) {
      chatSession = ai.chats.create({
        model: 'gemini-3-flash-preview',
        config: {
          systemInstruction: systemInstruction,
          temperature: 0.7,
        },
      });
    }

    const response = await chatSession.sendMessage({ message: userMessage });
    return response.text || "Desculpe, estou com dificuldades para processar sua resposta no momento. Tente novamente em alguns instantes.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Desculpe, ocorreu um erro na conexão com nosso assistente. Por favor, tente recarregar a página.";
  }
};

export const searchHotelsWithGemini = async (destination: string) => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Liste 6 hotéis reais ou muito realistas em ${destination}. Inclua preços base (custo) em reais (BRL).`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              id: { type: Type.STRING },
              name: { type: Type.STRING },
              location: { type: Type.STRING },
              basePrice: { type: Type.NUMBER, description: "Preço da diária em reais" },
              rating: { type: Type.NUMBER, description: "Nota de 1 a 5" },
              stars: { type: Type.NUMBER, description: "Estrelas de 1 a 5" },
              amenities: { type: Type.ARRAY, items: { type: Type.STRING } }
            }
          }
        }
      }
    });
    
    return JSON.parse(response.text || "[]");
  } catch (error) {
    console.error("Erro ao buscar hotéis:", error);
    return [];
  }
};

export const searchFlightsWithGemini = async (origin: string, destination: string) => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Liste 5 opções de voos diretos ou com conexão de ${origin} para ${destination} para uma data próxima. Forneça o site da companhia aérea em bookingUrl.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              id: { type: Type.STRING },
              airline: { type: Type.STRING },
              origin: { type: Type.STRING },
              destination: { type: Type.STRING },
              departureTime: { type: Type.STRING, description: "Horário HH:MM" },
              arrivalTime: { type: Type.STRING, description: "Horário HH:MM" },
              duration: { type: Type.STRING, description: "Ex: 1h 30m" },
              price: { type: Type.NUMBER, description: "Preço em reais" },
              bookingUrl: { type: Type.STRING, description: "URL do site da companhia aérea ou de busca" }
            }
          }
        }
      }
    });

    return JSON.parse(response.text || "[]");
  } catch (error) {
    console.error("Erro ao buscar voos:", error);
    return [];
  }
};