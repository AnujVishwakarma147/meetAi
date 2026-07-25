import { AlertCircle } from "lucide-react";

interface ErrorStateProps {
  description: string;
  title: string;
}

export const ErrorState = ({ description, title }: ErrorStateProps) => {
  return (
    <div className="grid min-h-[calc(100dvh-4rem)] place-items-center px-5 py-12 lg:min-h-[calc(100dvh-4.5rem)]">
      <div className="max-w-md text-center">
        <span className="mx-auto grid size-14 place-items-center rounded-2xl bg-red-50 text-red-600">
          <AlertCircle className="size-6" />
        </span>
        <h2 className="mt-4 text-lg font-bold text-zinc-950">{title}</h2>
        <p className="mt-2 text-sm leading-6 text-zinc-500">{description}</p>
      </div>
    </div>
  );
};
