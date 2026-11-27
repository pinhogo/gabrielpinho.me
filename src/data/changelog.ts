import type { LearningNote, NoteCategory } from '../types/portfolio'
import portfolioContent from './portfolioContent.json'

export const NOTE_CATEGORIES: NoteCategory[] = [
  'Todos',
  'PUCRS',
  'Tech',
  'Hardware/Eng',
  'Ensaios',
]

export const LEARNING_NOTES: LearningNote[] =
  portfolioContent.changelog as LearningNote[]
