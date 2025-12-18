
import { GoogleGenAI, Type } from "@google/genai";
import { Transaction, BankAccount, AIAdvice } from "./types";

export const getFinancialAdvice = async (
  accounts: BankAccount[],
  transactions: Transaction[]
): Promise<AIAdvice> => {
  // Use process.env.API_KEY directly for checks
  if (!process.env.API_KEY) {
    return {
      summary: "目前處於離線/展示模式，無法存取 AI 分析功能。請設定 API_KEY 以啟用智慧建議。",
      suggestions: ["檢查 Github Secrets 設定", "確認 API 金鑰有效性"],
      healthScore: 0
    };
  }

  // Always use process.env.API_KEY directly when initializing the GoogleGenAI client instance
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  // Prepare data for the prompt
  const dataSummary = {
    totalBalance: accounts.reduce((acc, curr) => acc + curr.balance, 0),
    accounts: accounts.map(a => ({ name: a.name, balance: a.balance })),
    recentTransactions: transactions.slice(0, 20).map(t => ({
      type: t.type,
      amount: t.amount,
      category: t.category,
      date: t.date
    }))
  };

  const prompt = `
    你是一位專業的財務顧問。請根據以下使用者的財務數據提供簡短、精確的分析與建議。
    數據：${JSON.stringify(dataSummary)}
    
    請以 JSON 格式回覆，包含：
    1. summary (string): 對目前財務狀況的整體評估（約 100 字）。
    2. suggestions (string[]): 3 個具體的行動建議。
    3. healthScore (number): 0-100 的財務健康分數。
  `;

  try {
    // Call generateContent with model name and prompt directly
    const response = await ai.models.generateContent({
      model: 'gemini-3-pro-preview',
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            summary: {
              type: Type.STRING,
              description: '財務狀況總體評估'
            },
            suggestions: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: '具體行動建議'
            },
            healthScore: {
              type: Type.NUMBER,
              description: '財務健康分數 (0-100)'
            }
          },
          propertyOrdering: ["summary", "suggestions", "healthScore"],
        }
      },
    });

    // Extract generated text directly from the response object .text property
    const jsonStr = response.text || "{}";
    const result = JSON.parse(jsonStr.trim());
    return result as AIAdvice;
  } catch (error) {
    console.error("AI Analysis Error:", error);
    return {
      summary: "AI 分析暫時無法使用，請稍後再試。",
      suggestions: ["手動檢視收支明細", "調整預算分配"],
      healthScore: 50
    };
  }
};
