/**********************************
 * XSS Demo
 * Vulnerable Version: 
 * Uses dangerouslySetInnerHTML which
 * treats user input as HTML
 * 
 * Safe Version:
 * Uses normal JSX which treats user
 * input like text
 **********************************/

import { useState } from "react";

function XssDemo() {
    const [review, setReview] = useState(
        `<img src=x onerror="alert('XSS attack!')" />`
    );

    return (
        <div>
            <h1>XSS Prevention Demo</h1>

            <p style={{ marginBottom: "15px" }}>
                This demo shows why user input should not be rendered as raw HTML.
            </p>

            <label>
                Product Review:
            </label>

            <br />

            <textarea
                rows="4"
                cols="60"
                value={review}
                onChange={(event) => setReview(event.target.value)}
                style={{ marginBottom: "20px" }}
            />

            <h2>Vulnerable Version</h2>

            <p>
                This version uses <code>dangerouslySetInnerHTML</code>, which Tells
                React to treat the review as real HTML.
            </p>

            <div
                style={{ border: "1px solid black", padding: "10px", marginBottom: "20px" }}
                dangerouslySetInnerHTML={{ __html: review }}
            />

            <h2>Safe Version</h2>

            <p>
                This version uses normal JSX, so React displays the review as text
                instead of executing it as HTML.
            </p>

            <div style={{ border: "1px solid black", padding: "10px", marginBottom: "20px" }}>
                {review}
            </div>
        </div>
        
    );
}

export default XssDemo;