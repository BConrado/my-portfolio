import { useEffect, useState } from "react";
import { Typography } from "@mui/material";

type Props = {
  text: string;
  typingSpeed?: number;
  deletingSpeed?: number;
  pauseTime?: number;
};

export default function TypewriterText({
  text,
  typingSpeed = 80,
  deletingSpeed = 50,
  pauseTime = 1200,
}: Props) {
  const [displayedText, setDisplayedText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    let timeout: number;

    if (!isDeleting && displayedText.length < text.length) {
      timeout = window.setTimeout(() => {
        setDisplayedText(text.slice(0, displayedText.length + 1));
      }, typingSpeed);
    } else if (!isDeleting && displayedText.length === text.length) {
      timeout = window.setTimeout(() => {
        setIsDeleting(true);
      }, pauseTime);
    } else if (isDeleting && displayedText.length > 0) {
      timeout = window.setTimeout(() => {
        setDisplayedText(text.slice(0, displayedText.length - 1));
      }, deletingSpeed);
    } else if (isDeleting && displayedText.length === 0) {
      timeout = window.setTimeout(() => {
        setIsDeleting(false);
      }, pauseTime / 2);
    }

    return () => window.clearTimeout(timeout);
  }, [text, displayedText, isDeleting, typingSpeed, deletingSpeed, pauseTime]);

  return (
    <Typography variant="h3" fontWeight={600}>
      {displayedText}
      <span
        style={{
          marginLeft: 2,
          opacity: 0.7,
          animation: "blink 1s step-start infinite",
          zIndex: 1,
        }}
      >
        |
      </span>
    </Typography>
  );
}
