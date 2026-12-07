import React from 'react';
import {Composition} from 'remotion';
import {Episode as Alexandria} from './episodes/alejandria/Episode';
import {TOTAL as A,FPS} from './episodes/alejandria/timeline';
import {Episode as Medusa} from './episodes/medusa/Episode';
import {TOTAL as M} from './episodes/medusa/timeline';
import {Episode as Apollo} from './episodes/apollo/Episode';
import {TOTAL as P} from './episodes/apollo/timeline';
export const Root=()=> <><Composition id="Apollo11" component={Apollo} width={1080} height={1920} fps={FPS} durationInFrames={P} defaultProps={{withAudio:false,captions:true}}/><Composition id="Medusa" component={Medusa} width={1080} height={1920} fps={FPS} durationInFrames={M} defaultProps={{withAudio:true,captions:true,ambience:true}}/><Composition id="Alejandria" component={Alexandria} width={1080} height={1920} fps={FPS} durationInFrames={A} defaultProps={{withAudio:true,captions:true}}/></>;
