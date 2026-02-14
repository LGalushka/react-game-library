import type { Genre, Platform } from "../typesGameLibrary"

export interface FormState {
  title: string
  genre: Genre
  platform: Platform
  rating: number
  completed: boolean  
}

export const initialFormState: FormState = {
  title: '',
  genre: 'Экшен',
  platform: 'PC',
  rating: 5,
  completed: false
}

// что можно делать с формой
type FormAction = 
| { type: 'SET_FIELD'; field: keyof FormState; value: FormState[keyof FormState]}
| { type: 'RESET'}

export const formReducer = (state: FormState, action: FormAction): FormState => {
  switch(action.type) {
    case "SET_FIELD":
      return {
        ...state,
        [action.field]: action.value,
      }
    case "RESET":
      return initialFormState

      default:
        return state
  }
}