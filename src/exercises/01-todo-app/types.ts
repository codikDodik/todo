export enum Prioroty {
  LOW = 'low', // Низкий
  MEDIUM = 'medium', // Средний
  HIGH = 'high', // Высокий
}

export const PriorotyLabels: Record<Prioroty, string> = {
  [Prioroty.HIGH]: 'Низкий',
  [Prioroty.MEDIUM]: 'Средний',
  [Prioroty.LOW]: 'Высокий',
}

export enum Status {
  TODO = 'todo', // Сделать
  PROGRESS = 'progress', // В прогрессе
  DONE = 'done', // Сделано
}

export const StatusLabels: Record<Status, string> = {
  [Status.TODO]: 'Сделать',
  [Status.PROGRESS]: 'В прогрессе',
  [Status.DONE]: 'Сделано',
}