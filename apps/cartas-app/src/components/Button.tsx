export interface ButtonProps {
  children: React.ReactNode;
  onClick: () => void;
}

export function Button({ children, onClick }: ButtonProps) {
  return (
    <button
      onClick={onClick}
      className="bg-gray-50 text-gray-900 p-4 rounded-lg"
    >
      {children}
    </button>
  );
}
