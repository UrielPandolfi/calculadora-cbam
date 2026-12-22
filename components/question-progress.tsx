export function QuestionProgress({current, total}: {current: number; total: number}) {
  if (current < 2) return null;

  return <span className="question-progress">Pregunta {current} de {total}</span>;
}
