"use client";
import React, { useState, useEffect } from "react";
import { Trash2, Plus, Clock, Building2, Home } from "lucide-react";
import { Routines, Task, DaySchedule } from "../app/types";
import { PixelButton, PixelCard } from "./PixelUi";

interface Props {
  routines: Routines;
  setRoutines: (routines: Routines) => void;
  daySchedule: DaySchedule;
  setDaySchedule: (schedule: DaySchedule) => void;
}

const WEEKDAYS = [
  { name: "Mon", dayNum: 1 },
  { name: "Tue", dayNum: 2 },
  { name: "Wed", dayNum: 3 },
  { name: "Thu", dayNum: 4 },
  { name: "Fri", dayNum: 5 },
];

export default function RoutineEditor({
  routines,
  setRoutines,
  daySchedule,
  setDaySchedule,
}: Props) {
  const [mounted, setMounted] = useState(false);
  const [activeTab, setActiveTab] = useState<"weekday" | "wfo" | "weekend">("weekday");

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <PixelCard title="Quest Configuration">
        <div className="p-4 font-mono text-xs">Loading Settings...</div>
      </PixelCard>
    );
  }

  const toggleDayMode = (dayNum: number, mode: "wfh" | "wfo") => {
    setDaySchedule({
      ...daySchedule,
      [dayNum]: mode,
    });
  };

  const updateTask = (
    id: number,
    field: keyof Task,
    value: string | number,
  ) => {
    const currentTasks = (routines[activeTab] || []) as Task[];

    const updated = currentTasks.map((t: Task) =>
      t.id === id ? { ...t, [field]: value } : t,
    );

    setRoutines({ ...routines, [activeTab]: updated });
  };

  const addTask = () => {
    const currentTasks = (routines[activeTab] || []) as Task[];
    const newTask: Task = {
      id: Date.now(),
      time: "12:00 – 01:00",
      task: "New Quest",
      category: "routine",
      xp: 10,
      priority: "medium",
    };

    setRoutines({
      ...routines,
      [activeTab]: [...currentTasks, newTask],
    });
  };

  const deleteTask = (id: number) => {
    const currentTasks = (routines[activeTab] || []) as Task[];
    const filtered = currentTasks.filter((t: Task) => t.id !== id);
    setRoutines({ ...routines, [activeTab]: filtered });
  };

  return (
    <div className="space-y-6">
      {/* Work Location Schedule Settings */}
      <PixelCard title="Weekly Work Location Schedule">
        <p className="text-[10px] font-sans text-gray-600 mb-4">
          Choose whether each weekday defaults to <b>WFH</b> or <b>WFO</b>.
        </p>

        <div className="grid grid-cols-5 gap-2">
          {WEEKDAYS.map(({ name, dayNum }) => {
            const currentMode = daySchedule[dayNum] || (dayNum === 2 || dayNum === 4 ? "wfo" : "wfh");
            const isWfo = currentMode === "wfo";

            return (
              <div
                key={dayNum}
                className="flex flex-col items-center gap-2 p-2 border-2 border-black bg-gray-50"
              >
                <span className="text-[10px] font-black uppercase">{name}</span>
                <button
                  onClick={() => toggleDayMode(dayNum, isWfo ? "wfh" : "wfo")}
                  className={`w-full py-1.5 flex flex-col items-center justify-center gap-1 border-2 border-black text-[8px] font-bold uppercase transition-all ${
                    isWfo
                      ? "bg-amber-400 text-black shadow-pixel"
                      : "bg-purple-600 text-white shadow-pixel"
                  }`}
                >
                  {isWfo ? (
                    <>
                      <Building2 size={12} /> WFO
                    </>
                  ) : (
                    <>
                      <Home size={12} /> WFH
                    </>
                  )}
                </button>
              </div>
            );
          })}
        </div>
      </PixelCard>

      {/* Routine Task Configurator */}
      <PixelCard title="Quest Routine Templates">
        <div className="flex gap-2 mb-6">
          <PixelButton
            variant={activeTab === "weekday" ? "primary" : "outline"}
            onClick={() => setActiveTab("weekday")}
            className="flex-1"
          >
            WFH Template
          </PixelButton>
          <PixelButton
            variant={activeTab === "wfo" ? "primary" : "outline"}
            onClick={() => setActiveTab("wfo")}
            className="flex-1"
          >
            WFO Template
          </PixelButton>
          <PixelButton
            variant={activeTab === "weekend" ? "primary" : "outline"}
            onClick={() => setActiveTab("weekend")}
            className="flex-1"
          >
            Weekend
          </PixelButton>
        </div>

        <div className="space-y-4">
          {((routines[activeTab] || []) as Task[]).map((task) => (
            <div
              key={task.id}
              className="flex flex-col md:flex-row gap-3 p-4 border-4 border-black bg-gray-50 shadow-[inset_4px_4px_0px_0px_rgba(0,0,0,0.1)]"
            >
              <div className="flex items-center gap-2 md:w-1/3">
                <Clock size={14} />
                <input
                  className="w-full bg-white border-2 border-black p-1 text-[8px] font-mono outline-none focus:bg-yellow-50"
                  value={task.time}
                  onChange={(e) => updateTask(task.id, "time", e.target.value)}
                />
              </div>
              <input
                className="flex-1 bg-white border-2 border-black p-1 text-[10px] font-mono font-bold outline-none focus:bg-yellow-50"
                value={task.task}
                onChange={(e) => updateTask(task.id, "task", e.target.value)}
              />
              <div className="flex items-center gap-2">
                <span className="text-[8px] font-black">XP</span>
                <input
                  type="number"
                  className="w-16 bg-white border-2 border-black p-1 text-[8px] outline-none"
                  value={task.xp}
                  onChange={(e) =>
                    updateTask(task.id, "xp", parseInt(e.target.value) || 0)
                  }
                />
                <button
                  onClick={() => deleteTask(task.id)}
                  className="bg-red-500 border-2 border-black p-1 text-white hover:bg-red-600 active:translate-y-0.5 transition-all"
                >
                  <Trash2 size={14} />
                </button>
              </div>
            </div>
          ))}

          <PixelButton
            variant="outline"
            className="w-full border-dashed opacity-70 hover:opacity-100"
            onClick={addTask}
          >
            <Plus size={16} /> Add Quest
          </PixelButton>
        </div>
      </PixelCard>
    </div>
  );
}
