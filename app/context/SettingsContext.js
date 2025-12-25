"use client";
import React, { createContext, useContext, useState, useEffect } from 'react';

const SettingsContext = createContext();

// Стандартные настройки (Те, что у нас были)
const DEFAULT_SETTINGS = {
  siteTitle: "Итоги капсул на",
  siteHighlight: "VimeWorld",
  prizes: [
    "Вимеры (любое кол-во)",
    "Сокровищница",
    "Прайм (Prime) статус",
    "Повышение доната",
    "Уникальный вид ника",
    "Капсулы (100 - 500 шт.)",
    "Танцевальная/убийственная капсула",
    "Свой уникальный персонаж",
    "Коины (любое кол-во)",
    "Скидка на Соло Левелинг",
    "iPhone 17 / iPhone 17 Pro Max",
    "Монитор ASUS ROG Strix 27",
    "AirPods Pro 3",
    "Кресло Zone 51",
    "Секретный приз",
    "Бонусная мини-игра",
    "Absolute"
  ],
  ranks: [
    "Игрок", "VIP", "Premium", "Holy", "Immortal", 
    "Divine", "Thane", "Elite", "Eternal", "Celestial", "Absolute"
  ]
};

export function SettingsProvider({ children }) {
  const [settings, setSettings] = useState(DEFAULT_SETTINGS);
  const [isLoaded, setIsLoaded] = useState(false);

  // Загружаем настройки из памяти браузера при запуске
  useEffect(() => {
    const saved = localStorage.getItem('vime-capsule-settings');
    if (saved) {
      try {
        setSettings(JSON.parse(saved));
      } catch (e) {
        console.error("Ошибка чтения настроек", e);
      }
    }
    setIsLoaded(true);
  }, []);

  // Функция сохранения
  const updateSettings = (newSettings) => {
    setSettings(newSettings);
    localStorage.setItem('vime-capsule-settings', JSON.stringify(newSettings));
  };

  // Сброс к заводским
  const resetSettings = () => {
    setSettings(DEFAULT_SETTINGS);
    localStorage.removeItem('vime-capsule-settings');
  };

  return (
    <SettingsContext.Provider value={{ settings, updateSettings, resetSettings, isLoaded }}>
      {children}
    </SettingsContext.Provider>
  );
}

export function useSettings() {
  return useContext(SettingsContext);
}
