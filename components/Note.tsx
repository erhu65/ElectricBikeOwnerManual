import React from "react";

interface NoteProps {
  title: string;
  children: React.ReactNode;
  className?: string;
}

const Note: React.FC<NoteProps> = ({ title, children, className = "" }) => {
  return (
    <div className={`mt-8 p-4 bg-primary-50 rounded-lg ${className}`}>
      <p className="text-sm text-primary-800">
        <strong>{title}：</strong>
        {children}
      </p>
    </div>
  );
};

export default Note;
