import {Composition, registerRoot, Still} from 'remotion';
import {Papiere} from './szenen/papiere';
import {Abstand, AbstandClip} from './szenen/abstand';
import {Haus} from './szenen/haus';
import {Klein390, Vergleich} from './tafeln';
const L = {width: 1920, height: 1080};
registerRoot(() => (
  <>
    <Still id="L1-papiere" component={Papiere} {...L} />
    <Still id="L2-abstand" component={Abstand} {...L} />
    <Still id="L3-haus" component={Haus} {...L} />
    <Composition id="M1-abstand" component={AbstandClip} {...L} fps={30} durationInFrames={150} />
    <Still id="tafel-langvideo" component={Vergleich} width={2436} height={1640} />
    <Still id="tafel-handy" component={Klein390} width={1330} height={400} />
  </>
));
