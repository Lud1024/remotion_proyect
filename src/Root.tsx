import React from 'react';
import {Composition} from 'remotion';
import {Episode as Alexandria} from './episodes/alejandria/Episode';
import {TOTAL as A,FPS} from './episodes/alejandria/timeline';
import {Episode as Medusa} from './episodes/medusa/Episode';
import {TOTAL as M} from './episodes/medusa/timeline';
export const Root=()=> <><Composition id="Medusa" component={Medusa} width={1080} height={1920} fps={FPS} durationInFrames={M} defaultProps={{withAudio:true,captions:true,ambience:true}}/><Composition id="Alejandria" component={Alexandria} width={1080} height={1920} fps={FPS} durationInFrames={A} defaultProps={{withAudio:true,captions:true}}/></>;
