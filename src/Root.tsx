import React from 'react';
import {Composition} from 'remotion';
import {Episode} from './episodes/alejandria/Episode';
import {TOTAL,FPS} from './episodes/alejandria/timeline';
export const Root=()=> <Composition id="Alejandria" component={Episode} width={1080} height={1920} fps={FPS} durationInFrames={TOTAL} defaultProps={{withAudio:false,captions:false}}/>;
