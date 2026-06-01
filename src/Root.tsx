import "./index.css";
import { Composition } from "remotion";
import { AIVideo, aiVideoSchema } from "./components/AIVideo";
import { FPS } from "./lib/constants";
import { getTimelinePath, loadTimelineFromFile } from "./lib/utils";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="pinky_promise"
        component={AIVideo}
        fps={FPS}
        width={1080}
        height={1920}
        durationInFrames={1}
        schema={aiVideoSchema}
        defaultProps={{
          timeline: null,
        }}
        calculateMetadata={async ({ props }) => {
          const { timeline, lengthFrames } = await loadTimelineFromFile(
            getTimelinePath("pinky_promise")
          );
          return {
            props: {
              ...props,
              timeline,
            },
            durationInFrames: Math.max(1, lengthFrames),
          };
        }}
      />
      <Composition
        id="history-of-venus"
        component={AIVideo}
        fps={FPS}
        width={1080}
        height={1920}
        durationInFrames={1}
        schema={aiVideoSchema}
        defaultProps={{
          timeline: null,
        }}
        calculateMetadata={async ({ props }) => {
          const { timeline, lengthFrames } = await loadTimelineFromFile(
            getTimelinePath("history-of-venus")
          );
          return {
            props: {
              ...props,
              timeline,
            },
            durationInFrames: Math.max(1, lengthFrames),
          };
        }}
      />
    </>
  );
};
