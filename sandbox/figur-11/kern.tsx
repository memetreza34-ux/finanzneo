import {useCurrentFrame} from 'remotion';
export const useT = () => useCurrentFrame() / 30;
