export function example() {
  return {
    version:1,
    canvas:{width:82,height:56},
    fabric:{minSpan:.3,maxSpan:18,spacing:1.4,travel:6,threadWidth:1.1},
    panels:[
      {id:'左翼',ink:'#973557',underlay:true,density:1,left:[[12,36],[18,24],[29,17],[39,17]],right:[[15,39],[27,37],[38,27],[40,19]]},
      {id:'右翼',ink:'#b14a61',underlay:true,density:1,left:[[42,16],[50,12],[62,15],[71,26]],right:[[44,18],[51,26],[61,30],[70,29]]},
      {id:'枝脉',ink:'#567148',underlay:false,density:.92,left:[[35,47],[42,37],[47,29],[48,24]],right:[[38,48],[45,39],[50,30],[51,25]]},
    ],
  };
}
