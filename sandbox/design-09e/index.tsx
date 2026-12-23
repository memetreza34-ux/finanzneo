import {Composition, registerRoot, Still} from 'remotion';
import {Gesichter, Haende, Koerper} from './szenen/menschen';
import {Abstand, Raeume} from './szenen/raeume';
import {Frei, FreiBogen} from './szenen/frei';
registerRoot(() => (
  <>
    <Still id="K1-gesichter" component={Gesichter} width={2000} height={1290} />
    <Still id="K2-haende" component={Haende} width={2000} height={700} />
    <Still id="K3-koerper" component={Koerper} width={2000} height={1400} />
    <Still id="K4-raeume" component={Raeume} width={2000} height={1530} />
    <Still id="K5-abstand" component={Abstand} width={2000} height={850} />
    <Still id="F1-frei" component={FreiBogen} width={2200} height={1280} />
    <Composition id="F1-frei-clip" component={Frei} width={1080} height={1920} fps={30} durationInFrames={150} />
  </>
));
