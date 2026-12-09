import sanitizeHtml from "sanitize-html";

const sanitizeOutput = (text) =>{
    return sanitizeHtml(text,{
        aloowedTages:[],
        allowedAttributes:{}
    }).trim();
};
export default sanitizeOutput; 