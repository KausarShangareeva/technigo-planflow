import { useCallback, useEffect, useRef, useState } from "react";
import TagIcon from "../../components/TagIcon";
import { useAvatar } from "../../hooks/useAvatar";
import UserAvatar from "../../components/UserAvatar";
import { usePlans } from "./hooks/usePlans";
import { readStorage, writeStorage } from "../../utils/storage";
import type { ScheduleEntry } from "./types";
import styles from "./Workspace.module.css";
import PDFPlanList from "./components/PDFPlanList";
import WeekPlan from "./components/WeekPlan";

type Orientation = "vertical" | "horizontal";

interface Draft {
  schedule: ScheduleEntry[];
  orientation: Orientation;
}

const DRAFT_KEY = "planflow_draft";

const loadDraft = (): Draft =>
  readStorage<Draft>(DRAFT_KEY, { schedule: [], orientation: "vertical" });

function getGreeting(): { emoji: string; text: string } {
  const h = new Date().getHours();
  if (h < 6) return { emoji: "🌙", text: "Good night" };
  if (h < 12) return { emoji: "☀️", text: "Good morning" };
  if (h < 18) return { emoji: "🌤️", text: "Good afternoon" };
  return { emoji: "✨", text: "Good evening" };
}

export default function Workspace() {
  const { uploadAvatar } = useAvatar();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const {
    plans,
    activePlanId,
    setActivePlanId,
    savePlan,
    updatePlan,
    loadPlan,
    deletePlan,
  } = usePlans();

  const pageRef = useRef<HTMLDivElement>(null);
  const [draft] = useState(loadDraft);
  const [schedule, setSchedule] = useState<ScheduleEntry[]>(draft.schedule);
  const [orientation, setOrientation] = useState<Orientation>(draft.orientation);

  // The table on the screen survives a reload, even before "Save"
  useEffect(() => {
    writeStorage(DRAFT_KEY, { schedule, orientation });
  }, [schedule, orientation]);

  const handleScheduleChange = useCallback((newSchedule: ScheduleEntry[]) => {
    setSchedule(newSchedule);
  }, []);

  const handleSave = useCallback(() => {
    if (schedule.length === 0) return;
    if (activePlanId) {
      updatePlan(activePlanId, schedule, orientation);
    } else {
      const plan = savePlan(schedule, orientation);
      setActivePlanId(plan.id);
    }
  }, [schedule, orientation, activePlanId, updatePlan, savePlan, setActivePlanId]);

  const handleCreateNew = useCallback(() => {
    if (schedule.length > 0) {
      if (activePlanId) {
        updatePlan(activePlanId, schedule, orientation);
      } else {
        savePlan(schedule, orientation);
      }
    }
    setSchedule([]);
    setActivePlanId(null);
    pageRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [schedule, orientation, activePlanId, updatePlan, savePlan, setActivePlanId]);

  const handleLoadPlan = useCallback(
    (planId: string) => {
      const plan = loadPlan(planId);
      if (plan) {
        setSchedule(plan.schedule);
        setOrientation(plan.orientation);
      }
    },
    [loadPlan],
  );

  const handleDeletePlan = useCallback(
    (planId: string) => {
      deletePlan(planId);
      if (activePlanId === planId) {
        setSchedule([]);
        setActivePlanId(null);
      }
    },
    [deletePlan, activePlanId, setActivePlanId],
  );

  return (
    <div className={styles.page} ref={pageRef}>
      <header className={styles.hero}>
        <div className={styles.heroLeft}>
          <UserAvatar
            name="PlanFlow"
            size={64}
            isCurrentUser
            showEditOverlay
            onClick={() => fileInputRef.current?.click()}
          />
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            className={styles.fileInput}
            onChange={(e) => {
              const file = e.target.files?.[0];
              if (file) uploadAvatar(file);
              e.target.value = "";
            }}
          />
          <div className={styles.heroText}>
            <p className={styles.greeting}>
              <TagIcon icon={getGreeting().emoji} size={22} /> {getGreeting().text}!
            </p>
            <p className={styles.subtitle}>Plan your week</p>
          </div>
        </div>
        <div className={styles.heroAccent} aria-hidden />
      </header>

      <WeekPlan
        schedule={schedule}
        onScheduleChange={handleScheduleChange}
        orientation={orientation}
        onOrientationChange={setOrientation}
        onSave={handleSave}
        canSave={schedule.length > 0}
      />

      <PDFPlanList
        plans={plans}
        activePlanId={activePlanId}
        onLoadPlan={handleLoadPlan}
        onCreateNew={handleCreateNew}
        onDeletePlan={handleDeletePlan}
      />
    </div>
  );
}
