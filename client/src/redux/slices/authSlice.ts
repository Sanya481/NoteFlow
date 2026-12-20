import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { LoginUserData } from '../../api/User';

interface AuthState {
  user: LoginUserData | null; // 👈 user может быть null или User
}

const initialState: AuthState = {
  user: null,
};

export const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    // Редьюсер для установки пользователя
    setUserData: (state, action: PayloadAction<LoginUserData>) => {
      state.user = action.payload;
    },
    clearUserData: (state) => {
      state.user = null;
    },
  },
});

// Экспортируем действия (actions) - это функции которые будем вызывать в компонентах
export const { setUserData, clearUserData } = authSlice.actions;

// Экспортируем редьюсер (он пойдет в хранилище)
export default authSlice.reducer;
