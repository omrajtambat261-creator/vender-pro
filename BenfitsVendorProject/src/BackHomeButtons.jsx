import React from "react";
import { useNavigate } from "react-router-dom";

export default function BackHomeButtons() {
    const navigate = useNavigate();

    const goBack = () => {
        navigate(-1);
    };

    const goHome = () => {
        navigate("/");
    };

    return (
        <div className="back-home-buttons">

            <button
                type="button"
                className="back-btn"
                onClick={goBack}
                title="Go to previous page"
            >
                <i className="bi bi-arrow-left"></i>
                <span>Back</span>
            </button>

            <button
                type="button"
                className="home-btn"
                onClick={goHome}
                title="Go to Home"
            >
                <i className="bi bi-house-fill"></i>
                <span>Home</span>
            </button>

        </div>
    );
}