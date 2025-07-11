import { useRoomQuestions } from '@/http/use-room-questions'
import { QuestionItem } from './question-item'

type QuestionListProps = {
  roomId: string
}

export function QuestionList({ roomId }: QuestionListProps) {
  const { data } = useRoomQuestions(roomId)
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="font-semibold text-2xl text-foreground">
          Perguntas & Respostas
        </h2>
      </div>

      {data?.data.questions?.length === 0 && (
        <p className="text-muted-foreground">
          Nenhuma pergunta foi feita ainda. Seja o primeiro a perguntar!
        </p>
      )}

      {data?.data.questions?.map((question) => (
        <QuestionItem key={question.id} question={question} />
      ))}
    </div>
  )
}
