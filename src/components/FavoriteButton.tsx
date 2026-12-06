"use client";
import { useState, useEffect } from "react";

type Props = {
    courseId: number;
};

export default function FavoriteButton({courseId}: Props){
    const [saved, setSaved] = useState(false);
    const key = `course-${courseId}-saved`;

    useEffect(()=>{
        setSaved(localStorage.getItem(key) === "true");
    }, [key]);

    function toggleFavorite(){
        const newValue = !saved;
        setSaved(newValue);
        localStorage.setItem(key, String(newValue));
    }

    return(
        <button onClick={toggleFavorite} className={`favorite-button ${saved ? "saved" : ""}`} >
            {saved ? "remove from favorites" : "add to favorites"}
        </button>
    );
}