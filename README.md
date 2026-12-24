# TaskFlow

**TaskFlow** — веб-приложение для управления задачами и отслеживания рабочего процесса команды.

Проект создан на React и TypeScript с использованием архитектуры Feature-Sliced Design (FSD). Он также служит стартовым шаблоном для будущих frontend-проектов.

## Tech Stack

- **React**
- **TypeScript**
- **Vite**
- **Sass / SCSS**
- **Feature-Sliced Design (FSD)**

## Features

- Dashboard с обзором задач.
- Список задач и отслеживание их статусов.
- Календарь дедлайнов.
- Информация о пользователях и участниках команды.
- Адаптивный интерфейс для разных размеров экранов.

## Project Structure

Проект организован по методологии Feature-Sliced Design.

```text
src/
├── app/
├── pages/
├── widgets/
├── features/
├── entities/
└── shared/
```

## Getting Started

### Requirements

- Node.js
- npm

### Installation

Клонируйте репозиторий:

```bash
git clone https://github.com/zamao9/taskflow-template.git
```

Перейдите в директорию проекта:

```bash
cd taskflow-template
```

Установите зависимости:

```bash
npm install
```

Запустите проект в режиме разработки:

```bash
npm run dev
```

### Build

Для production-сборки:

```bash
npm run build
```

Для проверки кода:

```bash
npm run lint
```

## Development Status

Проект находится в разработке. Функциональность и интерфейс могут изменяться.

## Preview

![TaskFlow Dashboard](screenshots/dashboard.png)

## Live Demo

[Открыть TaskFlow](https://taskflow-template.vercel.app/)
