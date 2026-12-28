// Where she stops in the MindSafe world, and how the view frames each moment.
import {createStage} from '../planet/stage';
import {pages} from './pages';
import {makeWorld} from './world';
const board=x=>[[x,3.2,10.6],[x,3.05,-1.6],[x-.2,4.3,15.6],[x-.2,3.9,-1.6]];
export const createMindsafe=host=>createStage(host,{pad:[-9.2,-1.5],
 stops:{pad:-5.6,phone:16.9,home:40.6,board:58.4,tree:75.6,report:96,parents:120.4,end:143.2},
 tall:{phone:19.6,home:43.8,board:61.2,tree:78.4,report:98.2,parents:123.2,end:146},front:['phone','home','board','tree','parents','end'],
 shots:{pad:[[-4.4,2.6,9.6],[-5.6,2.6,-1],[-5.4,3.3,14.4],[-5.4,2.9,-1]],phone:[[21.6,2.9,10],[21.9,2.75,-2],[21.4,4,16],[21.6,3.2,-2]],home:[[45.4,3,11],[45.6,2.7,-2],[46,4.2,18],[46.2,3.2,-2]],
  board:board(63.2),tree:[[80,3.1,11],[80.2,3,-2.5],[80.2,4.2,17.5],[80.3,3.6,-2.5]],report:[[101.6,3.2,11.8],[101.9,3,-2],[100.8,4,15],[100.8,3.4,-2]],parents:board(125.2),end:board(148),last:[[145.8,2.8,10.4],[147,3.15,-8],[146.6,3.6,13.4],[146.8,4.6,-8]]},
 pages,theme:{bg:'rgba(38,24,78,.95)',line:'#c9a8ff',mark:'#ffd27a',soft:'#d9cdf6'},make:makeWorld});
