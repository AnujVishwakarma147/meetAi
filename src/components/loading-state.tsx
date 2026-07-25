import { LoaderCircle } from "lucide-react";

interface LoadingStateProps {
  description: string;
  title: string;
}

export const LoadingState = ({ description, title }: LoadingStateProps) => {
  return (
    <div className="grid min-h-[calc(100dvh-4rem)] place-items-center px-5 py-12 lg:min-h-[calc(100dvh-4.5rem)]">
      <div className="text-center">
        <span className="mx-auto grid size-14 place-items-center rounded-2xl bg-emerald-50 text-emerald-700">
          <LoaderCircle className="size-6 animate-spin" />
        </span>
        <h2 className="mt-4 text-lg font-bold text-zinc-950">{title}</h2>
        <p className="mt-2 text-sm text-zinc-500">{description}</p>
      </div>
    </div>
  );
};
