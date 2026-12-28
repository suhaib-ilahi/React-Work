import { configureStore } from '@reduxjs/toolkit'
import taskReducer from './taskSlice.js'
import quoteReducer from './quoteSlice.js'

export const store = configureStore({
  reducer : {
    taskManager : taskReducer,
    quotes: quoteReducer,
  },
 })
