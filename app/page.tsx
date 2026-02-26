"use client";

import { useState } from "react";

interface Nota {
  id: number;
  texto: string;
  completed: boolean;
}

export default function Home() {
  const [notas, setNotas] = useState<Nota[]>([]);
  const [input, setInput] = useState("");
  const allNotas = notas.length;

  const agregarNota = () => {
    if (input.trim() === "") return;
    const nuevaNota: Nota = {
      id: Date.now(),
      texto: input.trim(),
      completed: false,
    };
    setNotas([nuevaNota, ...notas]);
    setInput("");
  };

  const eliminarNota = (id: number) => {
    setNotas(notas.filter((nota) => nota.id !== id));
  };

  return (
    <main className="min-h-screen bg-gray-100 p-8">
      <div className="max-w-md mx-auto">
        <h1 className="text-3xl font-bold text-gray-800 mb-6 text-center">
          Mis Notas
        </h1>

        <div className="flex gap-2 mb-6">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && agregarNota()}
            placeholder="Escribe una nota..."
            className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-black"
          />
          <button
            onClick={agregarNota}
            className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
          >
            Agregar
          </button>
        </div>

        <div className="space-y-3">
          {notas.length === 0 ? (
            <p className="text-center text-gray-500">No hay notas aún</p>
          ) : (
            notas.map((nota) => (
              <div
                key={nota.id}
                className="flex items-center justify-between bg-white p-4 rounded-lg shadow"
              >
                <input
                  type="checkbox"
                  checked={nota.completed}
                  onChange={() => {
                    setNotas(
                      notas.map((n) =>
                        n.id === nota.id
                          ? { ...n, completed: !n.completed }
                          : n,
                      ),
                    );
                  }}
                />
                <span
                  className={`text-gray-700 ${nota.completed ? "line-through text-gray-400" : ""}`}
                >
                  {nota.texto}
                </span>
                <button
                  onClick={() => eliminarNota(nota.id)}
                  className="px-3 py-1 text-red-500 hover:bg-red-50 rounded transition-colors"
                >
                  Eliminar
                </button>
              </div>
            ))
          )}
        </div>
        {allNotas > 0 && (
          <div className="flex mt-6 p-4 rounded-lg justify-center text-black">
            <p> Numero de notas {allNotas}</p>
          </div>
        )}
      </div>
    </main>
  );
}
