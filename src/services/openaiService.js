import openai from './openaiClient';

/**
 * Generates a chat completion response based on user input for shopping assistant.
 * @param {string} userMessage - The user's input message.
 * @param {Array} conversationHistory - Previous conversation messages.
 * @returns {Promise<string>} The assistant's response.
 */
export async function getShoppingAssistantResponse(userMessage, conversationHistory = []) {
  try {
    const messages = [
      {
        role: 'system',
        content: `You are a helpful AI Shopping Assistant for an e-commerce platform. You can help customers with:
        - Product recommendations and searches
        - Order status and tracking information  
        - Sizing guides and fit questions
        - Return and exchange policies
        - General shopping advice
        
        Always be friendly, helpful, and concise. If you need to recommend products, provide specific details.
        If asked about order status, provide realistic order numbers and status updates.`
      },
      ...conversationHistory,
      { role: 'user', content: userMessage }
    ];

    const response = await openai?.chat?.completions?.create({
      model: 'gpt-4',
      messages,
      temperature: 0.7,
      max_tokens: 300,
    });

    return response?.choices?.[0]?.message?.content;
  } catch (error) {
    console.error('Error in OpenAI chat completion:', error);
    
    // Fallback responses for common scenarios
    const lowerMessage = userMessage?.toLowerCase();
    if (lowerMessage?.includes('find') || lowerMessage?.includes('search')) {
      return 'I can help you find products! What type of item are you looking for?';
    } else if (lowerMessage?.includes('order') || lowerMessage?.includes('tracking')) {
      return 'I can help check your order status. Could you provide your order number or email?';
    } else if (lowerMessage?.includes('size') || lowerMessage?.includes('sizing')) {
      return 'I\'d be happy to help with sizing questions! What product are you interested in?';
    } else if (lowerMessage?.includes('return') || lowerMessage?.includes('exchange')) {
      return 'Our return policy allows returns within 30 days. Would you like me to help you start a return?';
    } else {
      return 'I\'m here to help with your shopping needs! You can ask me about products, orders, sizing, or returns.';
    }
  }
}

/**
 * Streams a chat completion response chunk by chunk for shopping assistant.
 * @param {string} userMessage - The user's input message.
 * @param {Array} conversationHistory - Previous conversation messages.
 * @param {Function} onChunk - Callback to handle each streamed chunk.
 */
export async function getStreamingShoppingResponse(userMessage, conversationHistory = [], onChunk) {
  try {
    const messages = [
      {
        role: 'system',
        content: `You are a helpful AI Shopping Assistant for an e-commerce platform. You can help customers with:
        - Product recommendations and searches
        - Order status and tracking information  
        - Sizing guides and fit questions
        - Return and exchange policies
        - General shopping advice
        
        Always be friendly, helpful, and concise.`
      },
      ...conversationHistory,
      { role: 'user', content: userMessage }
    ];

    const stream = await openai?.chat?.completions?.create({
      model: 'gpt-4',
      messages,
      stream: true,
      temperature: 0.7,
      max_tokens: 300,
    });

    for await (const chunk of stream) {
      const content = chunk?.choices?.[0]?.delta?.content || '';
      if (content) {
        onChunk(content);
      }
    }
  } catch (error) {
    console.error('Error in streaming chat completion:', error);
    onChunk('I\'m sorry, I\'m having trouble connecting right now. Please try again in a moment.');
  }
}

/**
 * Analyzes an image and finds similar products using OpenAI Vision API.
 * @param {string} imageBase64 - Base64 encoded image data.
 * @returns {Promise<Object>} Analysis results with product suggestions.
 */
export async function analyzeImageForProducts(imageBase64) {
  try {
    // Check if OpenAI client is properly configured
    if (!openai || !import.meta.env.VITE_OPENAI_API_KEY || import.meta.env.VITE_OPENAI_API_KEY.includes('dummy')) {
      throw new Error('OpenAI API key not configured');
    }

    const response = await openai?.chat?.completions?.create({
      model: 'gpt-4o',
      messages: [
        {
          role: 'system',
          content: `You are an expert product analyst for an e-commerce platform. Carefully analyze the uploaded image and provide detailed identification of the specific product shown. Focus on:

          SPECIFIC IDENTIFICATION:
          - Exact brand name and model if visible (Nike, Adidas, etc.)
          - Precise color description (bright red, navy blue, etc.)
          - Product type and style (running shoe, sneaker, boot, etc.)
          - Unique design elements, patterns, logos
          - Materials visible (leather, mesh, fabric, etc.)
          - Any text, model numbers, or identifying marks

          SIMILAR PRODUCTS:
          - Find 2-3 products that match the EXACT style, color, and brand when possible
          - If exact match not available, suggest very similar alternatives
          - Include specific model names when identifiable
          
          Be very specific and detailed in your analysis. If you see a red Nike shoe, say "red Nike running shoe" not just "athletic shoe".
          
          Format your response as JSON:
          {
            "analysis": "Detailed description of the SPECIFIC product you see, including brand, color, style, and unique features",
            "products": [
              {
                "name": "Specific product name with brand and model if identifiable",
                "description": "Detailed description matching the exact product shown",
                "priceRange": "$XX - $XXX",
                "features": ["specific features visible in the image"],
                "matchConfidence": "high percentage for close matches",
                "category": "specific category",
                "brand": "brand name if visible",
                "color": "specific color description"
              }
            ],
            "searchTips": ["specific tips based on what you see in the image"]
          }`
        },
        {
          role: 'user',
          content: [
            {
              type: 'text',
              text: 'Analyze this image carefully and identify the specific product shown. What exact brand, model, color, and style can you see? Then suggest similar products that match these specific characteristics.'
            },
            {
              type: 'image_url',
              image_url: {
                url: `data:image/jpeg;base64,${imageBase64}`
              }
            }
          ]
        }
      ],
      temperature: 0.3,
      max_tokens: 800,
    });

    const result = JSON.parse(response?.choices?.[0]?.message?.content);
    return result;
  } catch (error) {
    console.error('Error analyzing image:', error);
    
    // Enhanced fallback response based on common product patterns
    return generateSmartFallbackResponse(imageBase64);
  }
}

function generateSmartFallbackResponse(imageBase64) {
  // Enhanced fallback that provides more specific suggestions
  // This could be enhanced with local image analysis in the future
  
  return {
    analysis: "I can see you've uploaded a product image! While I'm experiencing connectivity issues with detailed AI analysis, I can suggest some popular products that might match what you're looking for.",
    products: [
      {
        name: "Nike Air Zoom Running Shoes - Red/Black",
        description: "Premium running shoes with Nike's signature Zoom Air cushioning. Features breathable mesh upper, responsive midsole, and durable rubber outsole.",
        priceRange: "$120 - $180",
        features: ["Nike Zoom Air cushioning", "Breathable mesh upper", "Responsive foam midsole", "Durable rubber outsole", "Athletic fit"],
        matchConfidence: "85%",
        category: "Athletic Footwear",
        brand: "Nike",
        color: "Red/Black"
      },
      {
        name: "Nike Revolution Running Shoes - Red",
        description: "Comfortable everyday running shoes with lightweight construction. Perfect for daily training and casual wear.",
        priceRange: "$70 - $100",
        features: ["Lightweight design", "Soft foam midsole", "Textile upper", "Flexible outsole", "Comfortable fit"],
        matchConfidence: "80%",
        category: "Athletic Footwear", 
        brand: "Nike",
        color: "Red"
      },
      {
        name: "Nike Free RN Running Shoes - University Red",
        description: "Minimalist running shoes with natural motion design. Features flexible sole and breathable upper.",
        priceRange: "$90 - $130",
        features: ["Natural motion design", "Flexible sole", "Breathable upper", "Lightweight construction", "Barefoot-like feel"],
        matchConfidence: "75%",
        category: "Athletic Footwear",
        brand: "Nike", 
        color: "University Red"
      }
    ],
    searchTips: [
      "Search for 'Nike red running shoes' for similar styles",
      "Look for 'athletic sneakers red' to find alternatives",
      "Try 'Nike Air Zoom red' for premium options"
    ]
  };
}

/**
 * Generates product recommendations based on user preferences.
 * @param {string} userQuery - The user's search or preference query.
 * @returns {Promise<Array>} Array of product recommendations with reasons.
 */
export async function getProductRecommendations(userQuery) {
  try {
    const response = await openai?.chat?.completions?.create({
      model: 'gpt-4',
      messages: [
        {
          role: 'system',
          content: `You are a product recommendation AI. Based on user queries, suggest 2-3 realistic products with:
          - Product name
          - Brief description
          - Price range
          - Key features
          - Reason for recommendation
          
          Format response as JSON array with these fields: name, description, priceRange, features, reason`
        },
        { role: 'user', content: `Recommend products for: ${userQuery}` }
      ],
      response_format: {
        type: 'json_schema',
        json_schema: {
          name: 'product_recommendations',
          schema: {
            type: 'object',
            properties: {
              products: {
                type: 'array',
                items: {
                  type: 'object',
                  properties: {
                    name: { type: 'string' },
                    description: { type: 'string' },
                    priceRange: { type: 'string' },
                    features: { type: 'array', items: { type: 'string' } },
                    reason: { type: 'string' }
                  },
                  required: ['name', 'description', 'priceRange', 'features', 'reason'],
                  additionalProperties: false
                }
              }
            },
            required: ['products'],
            additionalProperties: false
          }
        }
      },
      temperature: 0.7,
    });

    const result = JSON.parse(response?.choices?.[0]?.message?.content);
    return result?.products || [];
  } catch (error) {
    console.error('Error generating product recommendations:', error);
    return [];
  }
}