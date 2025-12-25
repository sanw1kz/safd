"use client";
import React, { Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
// Используем ../../ чтобы избежать ошибок импорта
import CapsuleCard from "../../components/CapsuleCard";
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

function CapsuleViewer() {
  const searchParams = useSearchParams();

  const data = {
    username: searchParams.get('username') || 'Anon',
    prizes: searchParams.get('prizes') ? searchParams.get('prizes').split(',') : [],
    // Читаем ранги из URL
    fromRank: searchParams.get('fromRank'),
    toRank: searchParams.get('toRank'),
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4 gap-6 bg-[#050505]">
      
      <div className="text-center">
        <h2 className="text-2xl font-bold text-white mb-1">Капсула <span className="text-purple-500">@{data.username}</span></h2>
      </div>

      <div className="scale-90 md:scale-100 shadow-2xl shadow-purple-900/20 rounded-3xl">
         <CapsuleCard data={data} />
      </div>

      <Link href="/" className="flex items-center gap-2 px-6 py-3 bg-white/10 hover:bg-white/20 text-white rounded-full font-medium transition-colors">
        <ArrowLeft size={16} /> Создать свою
      </Link>
    </div>
  );
}

export default function ViewPage() {
  return (
    <Suspense fallback={<div className="text-white p-10">Загрузка...</div>}>
      <CapsuleViewer />
    </Suspense>
  );
}
