import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ALL_SKILLS, LESSONS, type Item } from '@edu/content-math';
import type { Response } from '@edu/learning';
import { answerGame, bandOf, lessonItems, markLessonSeen } from '../store/db';
import { ActivityPlayer, type Feedback } from '../activities';
import { Axolotl } from '../ui/axolotl';
import { SpeakBtn } from '../ui/figures';
import { Btn, Card, Notice } from '../ui';
import { useStudent } from './student';

const LABEL = { text: '', rule: 'Regra', example: 'Exemplo', tip: 'Dica' } as const;

/** Mini-aula de uma habilidade: explicação curta + "tente você" (2 atividades novas) antes da prática. */
export function Aula() {
  const { skillId = '' } = useParams(); const { s } = useStudent(); const nav = useNavigate(); const lesson = LESSONS[skillId]; const skill = ALL_SKILLS.find((k) => k.id === skillId);
  const [items, setItems] = useState<Item[]>([]); const [i, setI] = useState(0); const [finished, setFinished] = useState(false); const [tried, setTried] = useState(false);
  useEffect(() => { if (lesson) setItems(lessonItems(s.id, skillId)); }, [skillId]);
  if (!lesson || !skill) return <div className="ax-page"><Card><h2>Aula não encontrada</h2><Btn onClick={() => nav('/s/estudar')}>Voltar</Btn></Card></div>;
  const kid = ['exploradores', 'aventureiros'].includes(bandOf(s)); const speech = [lesson.title, ...lesson.blocks.flatMap((b) => [b.title ?? '', ...b.body])].filter(Boolean).join('. ');
  const goPractice = () => { markLessonSeen(s.id, skillId); nav(`/s/session?kind=practice&skill=${skillId}`); };
  return <div className="ax-page ax-lesson"><div className="row"><Axolotl state="explicando" size={kid ? 96 : 64} cap={kid} /><div className="grow"><small className="ax-muted">{skill.subject === 'matematica' ? 'Matemática' : 'Português'}{skill.year ? ` · ${skill.year}º ano` : ''}{skill.term ? ` · ${skill.term}º bimestre` : ''}</small><h1>{lesson.title}</h1></div><SpeakBtn text={speech} label="Ouvir a aula" /></div>
    <Notice tone="info">Mini-aula em rascunho (revisão pedagógica pendente). A leitura em voz alta usa a voz do aparelho, quando houver.</Notice>
    {lesson.blocks.map((b, k) => <Card key={k} className={`ax-lblock ${b.t}`}>{b.t !== 'text' && <span className="ax-badge">{LABEL[b.t]}</span>}{b.title && b.title !== LABEL[b.t] ? <h3>{b.title}</h3> : null}{b.body.map((p, j) => <p key={j}>{p}</p>)}</Card>)}
    {!tried ? <Card><h2>Tente você!</h2><p className="ax-muted">Duas atividades para ver se ficou claro. Pode pedir dica.</p><Btn onClick={() => setTried(true)}>Começar</Btn> <Btn variant="ghost" onClick={goPractice}>Pular para a prática</Btn></Card>
      : !finished && items[i] ? <Card key={items[i]!.id}><h3>Atividade {i + 1} de {items.length}</h3><ActivityPlayer item={items[i]!} kid={kid} draftNotice={false} nextLabel={i + 1 >= items.length ? 'Terminar' : 'Próxima'} onNext={() => (i + 1 >= items.length ? setFinished(true) : setI(i + 1))} onSubmit={(r: Response, h: number): Feedback => answerGame(s.id, items[i]!, r, h, 'practice')} /></Card>
      : <Card><h2>Aula concluída!</h2><p>Agora vamos praticar com atividades novas dessa habilidade.</p><div className="row"><Btn onClick={goPractice}>Praticar agora</Btn><Btn variant="ghost" onClick={() => { markLessonSeen(s.id, skillId); nav('/s/estudar'); }}>Voltar para a trilha</Btn></div></Card>}
  </div>;
}
