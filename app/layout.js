export const metadata = {
  title: 'User Table App',
  description: 'Таблица пользователей с JSONPlaceholder',
}

export default function RootLayout({ children }) {
  return (
    <html lang="ru">
      <body>{children}</body>
    </html>
  )
}