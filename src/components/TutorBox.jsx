import {useState} from 'react';

function TutorBox({measurements}){
    const [question, setQuestion] = useState("");
    const [answer, setAnswer] = useState("");
    const [error, setError] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    
    async function handleSubmit(e) {
        e.preventDefault();
        setIsLoading(true);
        setError("");
        setAnswer("");
       try{
        const response = await fetch('http://localhost:8000/ask', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ question, measurements }),
        })
        if (!response.ok) {
            throw new Error(`Request failed with status ${response.status}`);
        }
        const data = await response.json();
        setAnswer(data.answer);
        
       }
        catch (err) {
            setError("An error occurred while fetching the answer.");
        } finally {
        setIsLoading(false);
        }
    }
    return(
        <>
            <form className="panel tutor-box" onSubmit={handleSubmit}>
                <div className="panel-header">
                    <span className="eyebrow">Step 3</span>
                    <h2>Ask the AI Tutor</h2>
                    <p>Ask questions about sewing, pattern making, or anything related to the measurements you provided.</p>
                </div>
                <div className="ask-row">
                <input
                    type="text"
                    placeholder="Type your question here..."
                    value={question}  
                    onChange={(e) => setQuestion(e.target.value)}
                    disabled={isLoading}
                />
                <button className="btn" type="submit" disabled={isLoading || question.trim() === ""}>
                    {isLoading ? "Thinking…" : "Ask the Tutor"}
                </button>
                </div>
                {error && <p className="error">{error}</p>}
                {answer && <p className="answer">{answer}</p>}
            </form>
        </>
    )


};
export default TutorBox;