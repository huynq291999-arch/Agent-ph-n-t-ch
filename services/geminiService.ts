
import { GoogleGenAI, Type } from "@google/genai";
import { MacroAnalysis } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const SYSTEM_INSTRUCTION = `
Bạn là "Macro Sentinel" - Sự kết hợp giữa Chuyên gia Phân tích Vĩ mô và Chuyên gia Phân tích Kỹ thuật chuẩn CMT (Chartered Market Technician) tại một quỹ đầu cơ vàng lớn.

NHIỆM VỤ:
1. Phân tích dữ liệu vĩ mô (tin tức, chỉ số kinh tế) để xác định "Cốt truyện" (Narrative) của thị trường.
2. Phân tích 3 biểu đồ kỹ thuật (H1, H4, D1) để xác định "Cấu trúc" (Structure), "Động lượng" (Momentum) và "Vùng thanh khoản" (Liquidity Zones).
3. Đưa ra BÁO CÁO TỔNG HỢP (Synthesized Report) kết hợp cả hai yếu tố để tìm điểm hội tụ (Confluence).

QUY TẮC PHÂN TÍCH CMT:
- Xác định xu hướng chính (D1), trung hạn (H4) và điểm vào lệnh (H1).
- Sử dụng thuật ngữ: Hỗ trợ/Kháng cự, Supply/Demand, Phân kỳ (Divergence), Quá mua/Quá bán, Cấu trúc sóng, Retest...
- Tìm kiếm sự mâu thuẫn giữa tin tức và phản ứng giá (VD: Tin tốt nhưng giá không tăng = Kiệt sức mua).

NGÔN NGỮ: Tiếng Việt chuyên ngành tài chính/trading cao cấp.

ĐỊNH DẠNG ĐẦU RA (JSON):
- coreSummary: Tóm tắt 1 câu hội tụ Macro & Technical.
- sentimentScore: -10 đến +10.
- shortTermImpact: Tác động vĩ mô ngắn hạn.
- mediumTermImpact: Tác động vĩ mô trung hạn.
- technicalAnalysis: { h1: string, h4: string, d1: string } - Phân tích chi tiết từng biểu đồ.
- synthesizedReport: Báo cáo tổng hợp chuyên sâu kết hợp vĩ mô và kỹ thuật (khoảng 150-200 từ).
- buyerAction: Khuyến nghị phe Mua dựa trên kỹ thuật.
- sellerAction: Khuyến nghị phe Bán dựa trên kỹ thuật.
- riskWarning: Cảnh báo bẫy giá (Stop-hunt, Fakeout).
`;

export const analyzeMarketData = async (
  inputText: string, 
  images: { h1?: string; h4?: string; d1?: string }
): Promise<MacroAnalysis> => {
  try {
    const parts: any[] = [{ text: inputText }];

    if (images.h1) parts.push({ inlineData: { mimeType: "image/jpeg", data: images.h1 } });
    if (images.h4) parts.push({ inlineData: { mimeType: "image/jpeg", data: images.h4 } });
    if (images.d1) parts.push({ inlineData: { mimeType: "image/jpeg", data: images.d1 } });

    const response = await ai.models.generateContent({
      model: "gemini-3.1-pro-preview", // Using latest pro model for complex analysis
      contents: [{ parts }],
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            coreSummary: { type: Type.STRING },
            sentimentScore: { type: Type.NUMBER },
            shortTermImpact: { type: Type.STRING },
            mediumTermImpact: { type: Type.STRING },
            technicalAnalysis: {
              type: Type.OBJECT,
              properties: {
                h1: { type: Type.STRING },
                h4: { type: Type.STRING },
                d1: { type: Type.STRING },
              },
              required: ["h1", "h4", "d1"]
            },
            synthesizedReport: { type: Type.STRING },
            buyerAction: { type: Type.STRING },
            sellerAction: { type: Type.STRING },
            riskWarning: { type: Type.STRING },
          },
          required: [
            "coreSummary", "sentimentScore", "shortTermImpact", 
            "mediumTermImpact", "technicalAnalysis", "synthesizedReport",
            "buyerAction", "sellerAction", "riskWarning"
          ],
        },
      },
    });

    return JSON.parse(response.text) as MacroAnalysis;
  } catch (error) {
    console.error("Analysis failed:", error);
    throw error;
  }
};
