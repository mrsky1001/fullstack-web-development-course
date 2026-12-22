# Спецификация ER-диаграммы базы данных `smartoffice`

Этот файл — точный чертёж для создания модели `smartoffice.mwb` в MySQL Workbench (5 нормализованных таблиц). Все имена таблиц и столбцов полностью совпадают с сервером в папке [`../../03. backend/`](../../03.%20backend/).

## Визуальная ER-схема

```mermaid
erDiagram
    users ||--o{ bookings : "оформляет (ON DELETE CASCADE)"
    rooms ||--o{ bookings : "бронируется (ON DELETE CASCADE)"
    rooms ||--o{ room_equipment : "оснащается (ON DELETE CASCADE)"
    equipment ||--o{ room_equipment : "входит в (ON DELETE CASCADE)"

    users {
        INT id PK "AUTO_INCREMENT"
        VARCHAR(50) login UK "NOT NULL"
        VARCHAR(255) password "NOT NULL (bcryptjs hash)"
        VARCHAR(150) fullName "NOT NULL"
        VARCHAR(100) email UK "NOT NULL"
        VARCHAR(20) phone "NOT NULL"
        DATETIME createdAt "DEFAULT CURRENT_TIMESTAMP"
    }

    rooms {
        INT id PK "AUTO_INCREMENT"
        VARCHAR(200) name "NOT NULL"
        TEXT description "NOT NULL"
        DECIMAL(10_2) price "NOT NULL, CHECK > 0"
        INT capacity "NOT NULL, CHECK > 0 (чел.)"
        DECIMAL(6_2) area "NOT NULL, CHECK > 0 (м²)"
        VARCHAR(255) image "DEFAULT img/no-image.svg"
        TINYINT(1) isPopular "DEFAULT 0"
        DATETIME createdAt "DEFAULT CURRENT_TIMESTAMP"
    }

    equipment {
        INT id PK "AUTO_INCREMENT"
        VARCHAR(100) name UK "NOT NULL"
    }

    room_equipment {
        INT roomId PK,FK "NOT NULL -> rooms.id"
        INT equipmentId PK,FK "NOT NULL -> equipment.id"
    }

    bookings {
        INT id PK "AUTO_INCREMENT"
        INT userId FK "NOT NULL -> users.id"
        INT roomId FK "NOT NULL -> rooms.id"
        DATE bookingDate "NOT NULL"
        INT hours "NOT NULL, CHECK 1..24"
        DECIMAL(10_2) totalPrice "NOT NULL, CHECK > 0"
        TEXT comment "NULL"
        DATETIME createdAt "DEFAULT CURRENT_TIMESTAMP"
    }
```

## Сводка настроек схемы

- **Имя схемы:** `smartoffice`
- **Кодировка:** `utf8mb4`
- **Сравнение (Collation):** `utf8mb4_unicode_ci`
- **Количество таблиц:** 5 (`users`, `rooms`, `equipment`, `room_equipment`, `bookings`)
- **Уникальные ограничения (`UNIQUE`):** `users.login`, `users.email`, `equipment.name`
- **Проверки (`CHECK`):** `rooms.price > 0`, `rooms.capacity > 0`, `rooms.area > 0`, `bookings.hours BETWEEN 1 AND 24`, `bookings.totalPrice > 0`
- **Внешние ключи (`ON DELETE CASCADE`):**
  - `bookings.userId` → `users(id)`
  - `bookings.roomId` → `rooms(id)`
  - `room_equipment.roomId` → `rooms(id)`
  - `room_equipment.equipmentId` → `equipment(id)`
- **Составной первичный ключ:** `room_equipment (roomId, equipmentId)`
