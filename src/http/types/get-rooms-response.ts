export type GetRoomsResponse = {
  data: {
    rooms: Array<{
      id: string
      name: string
      questionsCount: number
      createdAt: string
    }>
  }
}
