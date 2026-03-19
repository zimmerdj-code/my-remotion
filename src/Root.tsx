import "./index.css";
import { Composition } from "remotion";
import { MyFirstTest } from "./Composition";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="MyFirstTest"
        component={MyFirstTest}
        durationInFrames={90}
        fps={30}
        width={1280}
        height={720}
      />
    </>
  );
};
