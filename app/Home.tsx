"use client";
import { useState } from "react";
import {
  format,
  isWeekend,
  startOfWeek,
  endOfWeek,
  isWithinInterval,
} from "date-fns";
import {
  ChevronLeft,
  ChevronRight,
  Heart,
  Sword,
  Settings,
} from "lucide-react";
import { DEFAULT_ROUTINES } from "../data/defaultRoutine";
import { useLocalStorage } from "../hooks/useLocalStorage";
import { UserStats, Routines, History, Task } from "./types";
import BossFight from "../components/BossFight";
import RoutineEditor from "../components/RoutineEditor";
import { PixelButton } from "../components/PixelUi";

export default function App() {
  const [view, setView] = useState<"play" | "edit">("play");
  const [date, setDate] = useState<Date>(new Date());

  const [routines, setRoutines] = useLocalStorage<Routines>(
    "pixel_routines",
    DEFAULT_ROUTINES,
  );
  const [user, setUser] = useLocalStorage<UserStats>("pixel_user", {
    name: "Hero",
    level: 1,
    xp: 0,
    totalFinished: 0,
  });
  const [completed, setCompleted] = useLocalStorage<History>(
    "pixel_history",
    {},
  );

  const dateKey = format(date, "yyyy-MM-dd");
  const activeTasks = isWeekend(date) ? routines.weekend : routines.weekday;

  const handleToggle = (id: number, xp: number) => {
    const isDone = completed[dateKey]?.[id];
    const newCompleted = {
      ...completed,
      [dateKey]: { ...completed[dateKey], [id]: !isDone },
    };
    setCompleted(newCompleted);

    if (!isDone) {
      let newXp = user.xp + xp;
      let newLvl = user.level;
      if (newXp >= 100) {
        newLvl++;
        newXp -= 100;
      }
      setUser({
        ...user,
        xp: newXp,
        level: newLvl,
        totalFinished: user.totalFinished + 1,
      });
    }
  };

  const calculateWeekly = (): number => {
    const start = startOfWeek(date);
    const end = endOfWeek(date);
    let count = 0;
    Object.keys(completed).forEach((day) => {
      if (isWithinInterval(new Date(day), { start, end })) {
        count += Object.values(completed[day]).filter(Boolean).length;
      }
    });
    return (count / 40) * 100;
  };

  return (
    <div className="max-w-4xl mx-auto p-4 md:p-8 font-mono">
      <nav className="flex justify-between items-center bg-white border-4 border-black p-4 shadow-pixel mb-8">
        <div className="flex items-center gap-4">
          <div className="bg-yellow-300 border-4 border-black p-2 shadow-pixel">
            <Heart fill="red" />
          </div>
          <div>
            <h1 className="text-[10px] font-black uppercase">
              LVL.{user.level} {user.name}
            </h1>
            <div className="w-32 h-3 bg-gray-200 border-2 border-black mt-1">
              <div
                className="h-full bg-blue-500 transition-all duration-500"
                style={{ width: `${user.xp}%` }}
              />
            </div>
          </div>
        </div>
        <div className="flex gap-2">
          <PixelButton
            onClick={() => setView("play")}
            variant={view === "play" ? "primary" : "outline"}
          >
            <Sword size={16} />
          </PixelButton>
          <PixelButton
            onClick={() => setView("edit")}
            variant={view === "edit" ? "primary" : "outline"}
          >
            <Settings size={16} />
          </PixelButton>
        </div>
      </nav>

      {view === "play" ? (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="md:col-span-2 space-y-4">
            <div className="flex justify-between items-center bg-white border-4 border-black p-2 shadow-pixel">
              <button
                onClick={() =>
                  setDate(new Date(date.setDate(date.getDate() - 1)))
                }
              >
                <ChevronLeft />
              </button>
              <span className="text-[10px] font-black uppercase">
                {format(date, "EEEE, MMM dd")}
              </span>
              <button
                onClick={() =>
                  setDate(new Date(date.setDate(date.getDate() + 1)))
                }
              >
                <ChevronRight />
              </button>
            </div>

            {activeTasks.map((task: Task) => (
              <div
                key={task.id}
                onClick={() => handleToggle(task.id, task.xp)}
                className={`flex items-center justify-between p-4 border-4 border-black cursor-pointer transition-all
                  ${completed[dateKey]?.[task.id] ? "bg-gray-100 opacity-50 shadow-none" : "bg-white shadow-pixel hover:-translate-y-1"}`}
              >
                <div className="flex items-center gap-4">
                  <div
                    className={`w-6 h-6 border-4 border-black ${completed[dateKey]?.[task.id] ? "bg-green-400" : "bg-white"}`}
                  />
                  <div>
                    <p className="text-[10px] font-black uppercase">
                      {task.task}
                    </p>
                    <p className="text-[8px] opacity-60 font-sans">
                      {task.time} (+{task.xp}XP)
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <aside>
            <BossFight weeklyProgress={calculateWeekly()} />
          </aside>
        </div>
      ) : (
        <RoutineEditor routines={routines} setRoutines={setRoutines} />
      )}
    </div>
  );
}
