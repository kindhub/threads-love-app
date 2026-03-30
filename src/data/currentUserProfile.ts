/**
 * Профиль владельца аккаунта. В продакшене заменить на ответ API / слой доступа к БД.
 */
export type CurrentUserProfile = {
  id: string
  displayName: string
  /** Хэндл с ведущим @ */
  handle: string
  avatarUrl: string | null
  /** Плейсхолдер в круге, если нет avatarUrl */
  avatarInitial: string
  points: number
  answersCount: number
}

export async function fetchCurrentUserProfile(): Promise<CurrentUserProfile> {
  // Заглушка под реальный запрос
  return currentUserProfile
}

/** Снимок «из базы» для демо и разработки UI */
export const currentUserProfile: CurrentUserProfile = {
  id: 'user_demo_1',
  displayName: 'Алина Волкова',
  handle: '@alina.v',
  avatarUrl: null,
  avatarInitial: 'А',
  points: 2840,
  answersCount: 147,
}
