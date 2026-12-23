import {registerRoot, Still} from 'remotion';
import {ERBE} from './szenen/erbe';
import {STROM} from './szenen/strom';
// Phase 08: zwei Standbildfolgen, keine Videos. A = Short „Das Erbe, das keiner will“, B = Langvideo „Warum schaltet keiner ab?“, Sequenz „Das Dach“
registerRoot(() => (
  <>
    {ERBE.map((C, i) => <Still key={i} id={`A${i + 1}`} component={C} width={1080} height={1920} />)}
    {STROM.map((C, i) => <Still key={i} id={`B${i + 1}`} component={C} width={1920} height={1080} />)}
  </>
));
