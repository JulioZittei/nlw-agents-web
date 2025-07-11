export type GetRoomQuestionsResponse = {
  data: {
    questions: Array<{
      id: string
      question: string
      answer: string | null
      createdAt: string
      isGeneratingAnswer?: boolean
    }>
  }
}
