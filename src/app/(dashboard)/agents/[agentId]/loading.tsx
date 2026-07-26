import { LoadingState } from "@/components/loading-state";

const Loading = () => {
  return (
    <LoadingState
      description="This may take a few seconds"
      title="Loading Agent"
    />
  );
};

export default Loading;
