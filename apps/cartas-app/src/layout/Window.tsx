export function Window({ children = <></> }: { children?: React.ReactNode }) {
  return (
    <div className="bg-gray-800 h-lvh w-lvw text-gray-50 flex flex-col p-4">
      {children}
    </div>
  );
}
