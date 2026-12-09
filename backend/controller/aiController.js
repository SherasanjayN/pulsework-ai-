import ai from "../config/gemini.js";
import sanitizeOutput from "../utils/sanitizeOutput.js";
export const askGemini = async (req,res,next)=>{
    try{
        //Get question from frontend
        const { question } = req.body;
        //check question
        if(!question || typeof question !== "string" || question.trim() === "")
            return res.status(400).json({message:"Please Enter a question"});
    

    //send question to Gemini
    const response = await ai.models.generateContent({
        model: "gemini-3.5-flash-lite",
        contents: question.trim()
    });

    //Get AI Answer

    const answer = sanitizeOutput(response.text||"");
    //send answer to frontend
    return res.status(200).json({
        success:true,
        answer
    });

} catch (error) {
    console.error("========== GEMINI ERROR ==========");
    console.error("Message:", error.message);
    console.error("Status:", error.status);
    console.error("Details:", error);
    console.error("===================================");

    return res.status(500).json({
        success: false,
        message: "Unable to generate AI response",
        error: error.message,
        status: error.status
    });
}
};