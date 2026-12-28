// Where she stops in the DataGuard world, and how the view frames each moment.
import {createStage} from '../planet/stage';
import {pages} from './pages';
import {makeWorld} from './world';
const board=x=>[[x,3.2,10.6],[x,3.05,-1.6],[x-.2,4.3,15.6],[x-.2,3.9,-1.6]];
export const createDataguard=host=>createStage(host,{pad:[-9.2,-1.5],
 stops:{pad:-5.6,tower:16.9,springs:40.6,forge:65.3,seven:92.7,board:113.2,end:141.2},
 tall:{tower:20.1,springs:44.6,forge:67,seven:95.6,board:116,end:144},front:['tower','springs','forge','seven','board','end'],
 shots:{pad:[[-4.4,2.6,9.6],[-5.6,2.6,-1],[-5.4,3.3,14.4],[-5.4,2.9,-1]],tower:[[21.9,2.9,10.8],[22.1,2.75,-2],[22.4,4,16.6],[22.6,3.2,-2]],springs:[[46,3.1,11.8],[46.2,3,-3],[47,4.3,17],[47.2,3.6,-3]],
  forge:[[70.8,3.2,12.4],[71,2.7,-3],[69.6,4.2,16],[69.6,3.2,-3]],seven:[[96.1,3.4,13],[96.3,3.5,-3.4],[98,4.6,17.6],[98,4.2,-3.4]],board:board(118),end:board(146),last:[[143.9,2.9,10.6],[145.2,3.2,-8],[144.7,3.8,13.8],[144.9,4.5,-8]]},
 pages,theme:{bg:'rgba(6,44,56,.95)',line:'#62f0d2',mark:'#ffd057',soft:'#bfeee6'},make:makeWorld});
