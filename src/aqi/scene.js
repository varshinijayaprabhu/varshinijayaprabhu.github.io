// Where she stops in the AQI Insight world, and how the view frames each moment.
import {createStage} from '../planet/stage';
import {pages} from './pages';
import {makeWorld} from './world';
export const createAqi=host=>createStage(host,{pad:[-9.2,-1.5],
 stops:{pad:-5.6,street:17.2,six:36.2,board:51.4,map:64.6,room:92.2,start:106,levels:148.4,end:165.2},
 tall:{street:18.9,six:38,board:54.2,map:66.5,room:95,end:168},front:['street','board','map','room','end'],follow:['levels'],
 shots:{pad:[[-4.4,2.6,9.6],[-5.6,2.4,-1],[-5.4,3.3,14.4],[-5.4,2.8,-1]],street:[[20.6,2.9,9.4],[20.9,2.7,-2],[20.6,4,15.4],[20.6,3.1,-2]],six:[[41.9,3,13],[41.9,2.75,-1.8],[40.2,3.8,13.4],[40.2,2.9,-1.8]],
  board:[[56.2,3.2,10.6],[56.2,3.05,-1.6],[56,4.3,15.6],[56,3.9,-1.6]],map:[[69.4,4.2,11.2],[69.4,2.95,-1.7],[69.6,5.2,18],[69.6,3.1,-1.7]],room:[[97,3.2,10.6],[97,3.05,-1.6],[96.8,4.3,15.6],[96.8,3.9,-1.6]],start:[[108,3,11],[109,2.8,-2],[106.6,3.8,15],[106.8,3.2,-2]],levels:[[150.4,3,11],[150.4,2.8,-2],[148.8,3.8,15.4],[148.8,3.2,-2]],
  end:[[170,3.2,10.6],[170,3.05,-1.6],[169.8,4.3,15.6],[169.8,3.9,-1.6]],last:[[167.6,2.8,9.8],[168.6,2.9,-8],[168.6,3.6,13],[168.8,3.6,-8]]},
 pages,theme:{bg:'rgba(8,34,38,.95)',line:'#4fe9c8',mark:'#ffe27a',soft:'#b6ded6'},make:makeWorld});
