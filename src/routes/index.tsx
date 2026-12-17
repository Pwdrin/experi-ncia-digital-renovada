import { createFileRoute } from '@tanstack/react-router';
import { WorkspaceIntro } from '@/components/clinic-layout';
export const Route=createFileRoute('/')({
 validateSearch:(s:Record<string,unknown>):{patient?:string;tab?:string}=>({...typeof s['patient']==='string'?{patient:s['patient']}:{},...typeof s['tab']==='string'?{tab:s['tab']}:{}}),
 head:()=>({meta:[{title:'Prontuário do paciente | Encanto Digital'},{name:'description',content:'Um espaço acolhedor para acompanhar o paciente, da anamnese à evolução de cada tratamento.'},{property:'og:title',content:'Prontuário do paciente | Encanto Digital'},{property:'og:description',content:'Cada detalhe do atendimento, organizado em um só lugar.'},{property:'og:type',content:'website'},{name:'twitter:card',content:'summary_large_image'}]}),
 component:()=> <WorkspaceIntro title="Prontuário do paciente" subtitle="Uma história de cuidado. Cada detalhe, no lugar certo." tag="Seu espaço para um atendimento mais próximo."/>
});
