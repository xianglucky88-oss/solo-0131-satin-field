import { field } from './elements.js';

export function fabricFields(form,input) {
  form.replaceChildren();
  field(form,'下针间距（毫米）','spacing','number',input.fabric.spacing,{min:.35,max:5,step:.01,required:true});
  field(form,'免剪跨距（毫米）','travel','number',input.fabric.travel,{min:0,max:30,step:.1,required:true});
}

export function configure(input,form) {
  if (!form.reportValidity()) throw new Error('请检查布料参数');
  const values = new FormData(form);
  return { ...input,fabric:{ ...input.fabric,spacing:Number(values.get('spacing')),travel:Number(values.get('travel')) } };
}
