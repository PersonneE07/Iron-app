import React, { useState, useEffect, useRef } from "react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, ComposedChart, Area } from "recharts";
import { Dumbbell, TrendingUp, Calendar, Play, Check, Plus, Minus, Timer, Flame, ChevronRight, X, AlertCircle, Trophy, Settings, Edit3, Trash2, ChevronLeft, Zap, Target, Scale, Camera, Heart, Activity, Moon, Battery, Search, Info } from "lucide-react";
import DATASET_EXERCISES from "./data/datasetExercises.json";

// ═══════════════════════════════════════════════════════════════
// BIBLIOTHÈQUE D'EXERCICES (avec pondération musculaire)
// ═══════════════════════════════════════════════════════════════
// equipment: "barre", "haltere", "machine", "smith", "poulie", "poids_corps"
const EXERCISE_LIBRARY = [
  // POITRINE
  { id: "bench_bar", name: "Développé couché barre", category: "poitrine", type: "compound_upper", equipment: "barre", muscles: { pecs: 1, triceps: 0.4, epaules_avant: 0.3 } },
  { id: "bench_db", name: "Développé couché haltères", category: "poitrine", type: "compound_upper", equipment: "haltere", muscles: { pecs: 1, triceps: 0.4, epaules_avant: 0.3 } },
  { id: "bench_smith", name: "Développé couché Smith", category: "poitrine", type: "compound_upper", equipment: "smith", muscles: { pecs: 1, triceps: 0.4, epaules_avant: 0.3 } },
  { id: "bench_machine", name: "Développé couché machine (convergent)", category: "poitrine", type: "compound_upper", equipment: "machine", muscles: { pecs: 1, triceps: 0.4, epaules_avant: 0.3 } },
  { id: "bench_incline_bar", name: "Développé incliné barre", category: "poitrine", type: "compound_upper", equipment: "barre", muscles: { pecs: 1, triceps: 0.3, epaules_avant: 0.5 } },
  { id: "bench_incline_db", name: "Développé incliné haltères", category: "poitrine", type: "compound_upper", equipment: "haltere", muscles: { pecs: 1, triceps: 0.3, epaules_avant: 0.5 } },
  { id: "bench_incline_smith", name: "Développé incliné Smith", category: "poitrine", type: "compound_upper", equipment: "smith", muscles: { pecs: 1, triceps: 0.3, epaules_avant: 0.5 } },
  { id: "bench_incline_machine", name: "Développé incliné machine", category: "poitrine", type: "compound_upper", equipment: "machine", muscles: { pecs: 1, triceps: 0.3, epaules_avant: 0.5 } },
  { id: "chest_press_machine", name: "Chest press machine (assis)", category: "poitrine", type: "compound_upper", equipment: "machine", muscles: { pecs: 1, triceps: 0.4, epaules_avant: 0.3 } },
  { id: "dips", name: "Dips lestés", category: "poitrine", type: "compound_upper", equipment: "poids_corps", muscles: { pecs: 1, triceps: 0.7 } },
  { id: "dips_machine", name: "Dips machine assistée", category: "poitrine", type: "compound_upper", equipment: "machine", muscles: { pecs: 1, triceps: 0.7 } },
  { id: "pec_deck", name: "Peck deck (écartés machine)", category: "poitrine", type: "isolation", equipment: "machine", muscles: { pecs: 1 } },
  { id: "pec_fly_db", name: "Écartés haltères", category: "poitrine", type: "isolation", equipment: "haltere", muscles: { pecs: 1 } },
  { id: "cable_cross", name: "Écartés poulie (cable cross)", category: "poitrine", type: "isolation", equipment: "poulie", muscles: { pecs: 1 } },

  // DOS
  { id: "deadlift", name: "Soulevé de terre", category: "dos", type: "compound_lower", equipment: "barre", muscles: { dos: 1, ischios: 0.8, fessiers: 0.8 } },
  { id: "barbell_row", name: "Rowing barre", category: "dos", type: "compound_upper", equipment: "barre", muscles: { dos: 1, biceps: 0.4 } },
  { id: "db_row", name: "Rowing haltère 1 bras", category: "dos", type: "compound_upper", equipment: "haltere", muscles: { dos: 1, biceps: 0.4 } },
  { id: "tbar_row", name: "T-bar row machine", category: "dos", type: "compound_upper", equipment: "machine", muscles: { dos: 1, biceps: 0.4 } },
  { id: "chest_supported_row", name: "Rowing machine (pec calé)", category: "dos", type: "compound_upper", equipment: "machine", muscles: { dos: 1, biceps: 0.4 } },
  { id: "lat_pulldown", name: "Tirage vertical poulie", category: "dos", type: "compound_upper", equipment: "poulie", muscles: { dos: 1, biceps: 0.4 } },
  { id: "lat_pulldown_machine", name: "Tirage vertical machine (convergent)", category: "dos", type: "compound_upper", equipment: "machine", muscles: { dos: 1, biceps: 0.4 } },
  { id: "pull_up", name: "Tractions lestées", category: "dos", type: "compound_upper", equipment: "poids_corps", muscles: { dos: 1, biceps: 0.5 } },
  { id: "pull_up_machine", name: "Tractions machine assistée", category: "dos", type: "compound_upper", equipment: "machine", muscles: { dos: 1, biceps: 0.5 } },
  { id: "cable_row", name: "Rowing poulie basse", category: "dos", type: "compound_upper", equipment: "poulie", muscles: { dos: 1, biceps: 0.3 } },
  { id: "pullover_machine", name: "Pullover machine", category: "dos", type: "isolation", equipment: "machine", muscles: { dos: 1, pecs: 0.3 } },
  { id: "face_pull", name: "Face pull poulie", category: "dos", type: "isolation", equipment: "poulie", muscles: { dos: 0.7, epaules_arriere: 1 } },
  { id: "rear_delt_machine", name: "Rear delt machine (peck deck inversé)", category: "dos", type: "isolation", equipment: "machine", muscles: { epaules_arriere: 1, dos: 0.3 } },

  // ÉPAULES
  { id: "ohp_bar", name: "Développé militaire barre", category: "épaules", type: "compound_upper", equipment: "barre", muscles: { epaules_avant: 1, epaules_lateral: 0.5, triceps: 0.5 } },
  { id: "ohp_db", name: "Développé militaire haltères", category: "épaules", type: "compound_upper", equipment: "haltere", muscles: { epaules_avant: 1, epaules_lateral: 0.5, triceps: 0.5 } },
  { id: "ohp_smith", name: "Développé militaire Smith", category: "épaules", type: "compound_upper", equipment: "smith", muscles: { epaules_avant: 1, epaules_lateral: 0.5, triceps: 0.5 } },
  { id: "shoulder_press_machine", name: "Développé épaules machine", category: "épaules", type: "compound_upper", equipment: "machine", muscles: { epaules_avant: 1, epaules_lateral: 0.5, triceps: 0.5 } },
  { id: "lateral_db", name: "Élévations latérales haltères", category: "épaules", type: "isolation", equipment: "haltere", muscles: { epaules_lateral: 1 } },
  { id: "lateral_machine", name: "Élévations latérales machine", category: "épaules", type: "isolation", equipment: "machine", muscles: { epaules_lateral: 1 } },
  { id: "lateral_cable", name: "Élévations latérales poulie", category: "épaules", type: "isolation", equipment: "poulie", muscles: { epaules_lateral: 1 } },
  { id: "rear_delt", name: "Oiseau haltères", category: "épaules", type: "isolation", equipment: "haltere", muscles: { epaules_arriere: 1 } },

  // BRAS
  { id: "curl_bar", name: "Curl barre", category: "bras", type: "isolation", equipment: "barre", muscles: { biceps: 1 } },
  { id: "curl_db", name: "Curl haltères", category: "bras", type: "isolation", equipment: "haltere", muscles: { biceps: 1 } },
  { id: "hammer_curl", name: "Curl marteau haltères", category: "bras", type: "isolation", equipment: "haltere", muscles: { biceps: 1 } },
  { id: "incline_curl", name: "Curl incliné haltères", category: "bras", type: "isolation", equipment: "haltere", muscles: { biceps: 1 } },
  { id: "curl_machine", name: "Curl biceps machine", category: "bras", type: "isolation", equipment: "machine", muscles: { biceps: 1 } },
  { id: "curl_cable", name: "Curl poulie basse", category: "bras", type: "isolation", equipment: "poulie", muscles: { biceps: 1 } },
  { id: "preacher_curl", name: "Curl pupitre machine (Larry Scott)", category: "bras", type: "isolation", equipment: "machine", muscles: { biceps: 1 } },
  { id: "triceps_pulley", name: "Extension triceps poulie haute", category: "bras", type: "isolation", equipment: "poulie", muscles: { triceps: 1 } },
  { id: "triceps_machine", name: "Extension triceps machine", category: "bras", type: "isolation", equipment: "machine", muscles: { triceps: 1 } },
  { id: "skullcrusher", name: "Barre au front", category: "bras", type: "isolation", equipment: "barre", muscles: { triceps: 1 } },
  { id: "overhead_ext", name: "Extension triceps nuque poulie", category: "bras", type: "isolation", equipment: "poulie", muscles: { triceps: 1 } },
  { id: "dips_bench", name: "Dips entre bancs", category: "bras", type: "isolation", equipment: "poids_corps", muscles: { triceps: 1, pecs: 0.3 } },

  // JAMBES
  { id: "squat", name: "Squat barre", category: "jambes", type: "compound_lower", equipment: "barre", muscles: { quadriceps: 1, fessiers: 0.7, ischios: 0.3 } },
  { id: "squat_smith", name: "Squat Smith", category: "jambes", type: "compound_lower", equipment: "smith", muscles: { quadriceps: 1, fessiers: 0.7, ischios: 0.3 } },
  { id: "front_squat", name: "Front squat", category: "jambes", type: "compound_lower", equipment: "barre", muscles: { quadriceps: 1, fessiers: 0.5 } },
  { id: "hack_squat", name: "Hack squat machine", category: "jambes", type: "compound_lower", equipment: "machine", muscles: { quadriceps: 1, fessiers: 0.5 } },
  { id: "pendulum_squat", name: "Pendulum squat machine", category: "jambes", type: "compound_lower", equipment: "machine", muscles: { quadriceps: 1, fessiers: 0.5 } },
  { id: "rdl", name: "Soulevé de terre roumain", category: "jambes", type: "compound_lower", equipment: "barre", muscles: { ischios: 1, fessiers: 0.8 } },
  { id: "rdl_db", name: "Soulevé de terre roumain haltères", category: "jambes", type: "compound_lower", equipment: "haltere", muscles: { ischios: 1, fessiers: 0.8 } },
  { id: "leg_press", name: "Presse à cuisses 45°", category: "jambes", type: "compound_lower", equipment: "machine", muscles: { quadriceps: 1, fessiers: 0.5 } },
  { id: "vertical_press", name: "Presse verticale", category: "jambes", type: "compound_lower", equipment: "machine", muscles: { quadriceps: 1, fessiers: 0.5 } },
  { id: "leg_press_uni", name: "Presse unilatérale", category: "jambes", type: "compound_lower", equipment: "machine", muscles: { quadriceps: 1, fessiers: 0.6 } },
  { id: "leg_curl", name: "Leg curl machine (allongé)", category: "jambes", type: "isolation", equipment: "machine", muscles: { ischios: 1 } },
  { id: "leg_curl_seated", name: "Leg curl assis machine", category: "jambes", type: "isolation", equipment: "machine", muscles: { ischios: 1 } },
  { id: "leg_extension", name: "Leg extension machine", category: "jambes", type: "isolation", equipment: "machine", muscles: { quadriceps: 1 } },
  { id: "bulgarian_split", name: "Fentes bulgares haltères", category: "jambes", type: "compound_lower", equipment: "haltere", muscles: { quadriceps: 0.8, fessiers: 1 } },
  { id: "bulgarian_smith", name: "Fentes bulgares Smith", category: "jambes", type: "compound_lower", equipment: "smith", muscles: { quadriceps: 0.8, fessiers: 1 } },
  { id: "lunges_smith", name: "Fentes Smith", category: "jambes", type: "compound_lower", equipment: "smith", muscles: { quadriceps: 0.8, fessiers: 1 } },
  { id: "calf_raise", name: "Mollets debout machine", category: "jambes", type: "isolation", equipment: "machine", muscles: { mollets: 1 } },
  { id: "calf_raise_seated", name: "Mollets assis machine", category: "jambes", type: "isolation", equipment: "machine", muscles: { mollets: 1 } },
  { id: "hip_thrust", name: "Hip thrust barre", category: "jambes", type: "compound_lower", equipment: "barre", muscles: { fessiers: 1, ischios: 0.5 } },
  { id: "hip_thrust_machine", name: "Hip thrust machine", category: "jambes", type: "compound_lower", equipment: "machine", muscles: { fessiers: 1, ischios: 0.5 } },
  { id: "abductor_machine", name: "Abducteurs machine", category: "jambes", type: "isolation", equipment: "machine", muscles: { fessiers: 1 } },
  { id: "adductor_machine", name: "Adducteurs machine", category: "jambes", type: "isolation", equipment: "machine", muscles: { fessiers: 0.5 } },
  { id: "glute_kickback", name: "Kickback fessiers machine/poulie", category: "jambes", type: "isolation", equipment: "machine", muscles: { fessiers: 1 } },

  // ABDOS
  { id: "cable_crunch", name: "Crunch poulie", category: "abdos", type: "isolation", equipment: "poulie", muscles: { abdos: 1 } },
  { id: "crunch_machine", name: "Crunch machine", category: "abdos", type: "isolation", equipment: "machine", muscles: { abdos: 1 } },
  { id: "hanging_leg", name: "Relevés jambes suspendu", category: "abdos", type: "isolation", equipment: "poids_corps", muscles: { abdos: 1 } },
  { id: "ab_roller", name: "Roue abdominale", category: "abdos", type: "isolation", equipment: "poids_corps", muscles: { abdos: 1 } },
];

const EQUIPMENT_LABELS = {
  barre: "Barre libre", haltere: "Haltères", machine: "Machine guidée",
  smith: "Smith machine", poulie: "Poulie", poids_corps: "Poids du corps",
  kettlebell: "Kettlebell", bande: "Élastique", accessoire: "Accessoire", cardio_machine: "Machine cardio",
};

const MUSCLE_GROUPS = [
  { id: "pecs", label: "Pecs", target: [10, 20] },
  { id: "dos", label: "Dos", target: [10, 20] },
  { id: "quadriceps", label: "Quadriceps", target: [10, 20] },
  { id: "ischios", label: "Ischios", target: [8, 16] },
  { id: "fessiers", label: "Fessiers", target: [8, 16] },
  { id: "epaules_avant", label: "Épaules avant", target: [6, 12] },
  { id: "epaules_lateral", label: "Épaules latéral", target: [8, 16] },
  { id: "epaules_arriere", label: "Épaules arrière", target: [8, 16] },
  { id: "biceps", label: "Biceps", target: [8, 16] },
  { id: "triceps", label: "Triceps", target: [8, 16] },
  { id: "mollets", label: "Mollets", target: [8, 16] },
  { id: "abdos", label: "Abdos", target: [6, 12] },
  { id: "avant_bras", label: "Avant-bras", target: [4, 8] },
  { id: "adducteurs", label: "Adducteurs", target: [4, 8] },
  { id: "abducteurs", label: "Abducteurs", target: [4, 8] },
];

// Bibliothèque étendue (exercices curés + dataset externe importé, ~1300 exercices)
const FULL_EXERCISE_LIBRARY = [...EXERCISE_LIBRARY, ...DATASET_EXERCISES];
const normalizeSearch = (s) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();

// ═══════════════════════════════════════════════════════════════
// SPLITS DISPONIBLES
// ═══════════════════════════════════════════════════════════════
const SPLITS = {
  ppl: {
    label: "Push / Pull / Legs",
    description: "3 séances/semaine · Hypertrophie équilibrée",
    frequency: 3,
    sessions: {
      push: { name: "Push — Pecs / Épaules / Triceps", icon: "🔥",
        exercises: [
          { id: "bench_machine", sets: 4, repsMin: 6, repsMax: 8, rpeTarget: 8, rest: 150 },
          { id: "bench_incline_machine", sets: 3, repsMin: 8, repsMax: 10, rpeTarget: 8, rest: 120 },
          { id: "shoulder_press_machine", sets: 3, repsMin: 8, repsMax: 10, rpeTarget: 8, rest: 120 },
          { id: "lateral_machine", sets: 4, repsMin: 12, repsMax: 15, rpeTarget: 8, rest: 75 },
          { id: "triceps_pulley", sets: 3, repsMin: 10, repsMax: 12, rpeTarget: 8, rest: 75 },
        ]},
      pull: { name: "Pull — Dos / Biceps", icon: "⚡",
        exercises: [
          { id: "lat_pulldown_machine", sets: 4, repsMin: 8, repsMax: 10, rpeTarget: 8, rest: 120 },
          { id: "chest_supported_row", sets: 4, repsMin: 8, repsMax: 10, rpeTarget: 8, rest: 120 },
          { id: "cable_row", sets: 3, repsMin: 10, repsMax: 12, rpeTarget: 8, rest: 90 },
          { id: "rear_delt_machine", sets: 3, repsMin: 12, repsMax: 15, rpeTarget: 8, rest: 75 },
          { id: "curl_machine", sets: 3, repsMin: 10, repsMax: 12, rpeTarget: 8, rest: 75 },
        ]},
      legs: { name: "Legs — Jambes", icon: "🦵",
        exercises: [
          { id: "hack_squat", sets: 4, repsMin: 8, repsMax: 10, rpeTarget: 8, rest: 150 },
          { id: "leg_press", sets: 3, repsMin: 10, repsMax: 12, rpeTarget: 8, rest: 120 },
          { id: "leg_curl", sets: 4, repsMin: 10, repsMax: 12, rpeTarget: 8, rest: 90 },
          { id: "leg_extension", sets: 3, repsMin: 12, repsMax: 15, rpeTarget: 8, rest: 75 },
          { id: "calf_raise", sets: 4, repsMin: 12, repsMax: 15, rpeTarget: 8, rest: 60 },
        ]},
    },
    rotation: ["push", "pull", "legs"],
  },
  upper_lower: {
    label: "Upper / Lower",
    description: "4 séances/semaine · Fréquence élevée",
    frequency: 4,
    sessions: {
      upper_a: { name: "Upper A — Force haut", icon: "💪",
        exercises: [
          { id: "bench_machine", sets: 4, repsMin: 6, repsMax: 8, rpeTarget: 8, rest: 150 },
          { id: "chest_supported_row", sets: 4, repsMin: 6, repsMax: 8, rpeTarget: 8, rest: 150 },
          { id: "shoulder_press_machine", sets: 3, repsMin: 8, repsMax: 10, rpeTarget: 8, rest: 120 },
          { id: "lat_pulldown_machine", sets: 3, repsMin: 8, repsMax: 10, rpeTarget: 8, rest: 120 },
          { id: "curl_machine", sets: 3, repsMin: 10, repsMax: 12, rpeTarget: 8, rest: 75 },
          { id: "triceps_pulley", sets: 3, repsMin: 10, repsMax: 12, rpeTarget: 8, rest: 75 },
        ]},
      lower_a: { name: "Lower A — Force bas", icon: "🦵",
        exercises: [
          { id: "hack_squat", sets: 4, repsMin: 6, repsMax: 8, rpeTarget: 8, rest: 180 },
          { id: "leg_curl", sets: 4, repsMin: 8, repsMax: 10, rpeTarget: 8, rest: 120 },
          { id: "leg_press", sets: 3, repsMin: 10, repsMax: 12, rpeTarget: 8, rest: 120 },
          { id: "leg_extension", sets: 3, repsMin: 12, repsMax: 15, rpeTarget: 8, rest: 75 },
          { id: "calf_raise", sets: 4, repsMin: 12, repsMax: 15, rpeTarget: 8, rest: 60 },
        ]},
      upper_b: { name: "Upper B — Volume haut", icon: "🔥",
        exercises: [
          { id: "bench_incline_machine", sets: 4, repsMin: 8, repsMax: 10, rpeTarget: 8, rest: 120 },
          { id: "cable_row", sets: 4, repsMin: 8, repsMax: 10, rpeTarget: 8, rest: 120 },
          { id: "lateral_machine", sets: 4, repsMin: 12, repsMax: 15, rpeTarget: 8, rest: 75 },
          { id: "rear_delt_machine", sets: 3, repsMin: 12, repsMax: 15, rpeTarget: 8, rest: 75 },
          { id: "preacher_curl", sets: 3, repsMin: 10, repsMax: 12, rpeTarget: 8, rest: 75 },
          { id: "triceps_machine", sets: 3, repsMin: 10, repsMax: 12, rpeTarget: 8, rest: 75 },
        ]},
      lower_b: { name: "Lower B — Volume bas", icon: "⚡",
        exercises: [
          { id: "leg_press", sets: 4, repsMin: 10, repsMax: 12, rpeTarget: 8, rest: 150 },
          { id: "leg_curl_seated", sets: 4, repsMin: 10, repsMax: 12, rpeTarget: 8, rest: 90 },
          { id: "leg_extension", sets: 3, repsMin: 12, repsMax: 15, rpeTarget: 8, rest: 75 },
          { id: "hip_thrust_machine", sets: 3, repsMin: 10, repsMax: 12, rpeTarget: 8, rest: 90 },
          { id: "calf_raise_seated", sets: 4, repsMin: 15, repsMax: 20, rpeTarget: 8, rest: 45 },
        ]},
    },
    rotation: ["upper_a", "lower_a", "upper_b", "lower_b"],
  },
  full_body: {
    label: "Full Body",
    description: "3 séances/semaine · Corps entier à chaque séance",
    frequency: 3,
    sessions: {
      fb_a: { name: "Full Body A", icon: "🏋️",
        exercises: [
          { id: "hack_squat", sets: 3, repsMin: 6, repsMax: 8, rpeTarget: 8, rest: 150 },
          { id: "bench_machine", sets: 3, repsMin: 6, repsMax: 8, rpeTarget: 8, rest: 150 },
          { id: "chest_supported_row", sets: 3, repsMin: 8, repsMax: 10, rpeTarget: 8, rest: 120 },
          { id: "leg_curl", sets: 3, repsMin: 10, repsMax: 12, rpeTarget: 8, rest: 90 },
          { id: "lateral_machine", sets: 3, repsMin: 12, repsMax: 15, rpeTarget: 8, rest: 60 },
          { id: "curl_machine", sets: 2, repsMin: 10, repsMax: 12, rpeTarget: 8, rest: 60 },
        ]},
      fb_b: { name: "Full Body B", icon: "⚔️",
        exercises: [
          { id: "leg_press", sets: 3, repsMin: 8, repsMax: 10, rpeTarget: 8, rest: 150 },
          { id: "shoulder_press_machine", sets: 3, repsMin: 8, repsMax: 10, rpeTarget: 8, rest: 120 },
          { id: "lat_pulldown_machine", sets: 3, repsMin: 8, repsMax: 10, rpeTarget: 8, rest: 120 },
          { id: "leg_extension", sets: 3, repsMin: 12, repsMax: 15, rpeTarget: 8, rest: 75 },
          { id: "bench_incline_machine", sets: 3, repsMin: 10, repsMax: 12, rpeTarget: 8, rest: 90 },
          { id: "triceps_pulley", sets: 2, repsMin: 10, repsMax: 12, rpeTarget: 8, rest: 60 },
        ]},
      fb_c: { name: "Full Body C", icon: "🔱",
        exercises: [
          { id: "bulgarian_smith", sets: 3, repsMin: 8, repsMax: 10, rpeTarget: 8, rest: 120 },
          { id: "chest_press_machine", sets: 3, repsMin: 8, repsMax: 10, rpeTarget: 8, rest: 120 },
          { id: "cable_row", sets: 3, repsMin: 10, repsMax: 12, rpeTarget: 8, rest: 90 },
          { id: "hip_thrust_machine", sets: 3, repsMin: 10, repsMax: 12, rpeTarget: 8, rest: 90 },
          { id: "rear_delt_machine", sets: 3, repsMin: 12, repsMax: 15, rpeTarget: 8, rest: 60 },
          { id: "calf_raise", sets: 3, repsMin: 12, repsMax: 15, rpeTarget: 8, rest: 45 },
        ]},
    },
    rotation: ["fb_a", "fb_b", "fb_c"],
  },
};

// Compat : le profil stocke activeSplit + programs { ppl, upper_lower, full_body }
// Par défaut PPL
const DEFAULT_SPLIT = "ppl";
const DEFAULT_PROGRAM = SPLITS.ppl.sessions; // rétrocompat

// ═══════════════════════════════════════════════════════════════
// PROTOCOLES D'ÉCHAUFFEMENT
// ═══════════════════════════════════════════════════════════════
const WARMUP_PROTOCOLS = {
  // Basés sur le type de séance (détecté via les muscles dominants)
  upper: {
    label: "Haut du corps",
    steps: [
      { duration: 180, label: "Cardio léger", desc: "3 min vélo/rameur à allure modérée (RPE 4-5)" },
      { duration: 60, label: "Mobilité épaules", desc: "Cercles bras × 10, band pull-apart × 15" },
      { duration: 60, label: "Activation scapulaires", desc: "Scapular pull-ups × 10, face pulls légers × 15" },
      { duration: 120, label: "Montée en charge", desc: "Barre vide ou 40% × 8, puis 60% × 5, 80% × 3 sur ton 1er exo" },
    ],
  },
  lower: {
    label: "Bas du corps",
    steps: [
      { duration: 180, label: "Cardio léger", desc: "3 min vélo/rameur à allure modérée" },
      { duration: 60, label: "Mobilité hanches", desc: "World's greatest stretch × 5 par côté, hip openers" },
      { duration: 60, label: "Activation fessiers", desc: "Glute bridges × 15, band walks × 10 par côté" },
      { duration: 120, label: "Montée en charge", desc: "Charge vide × 10, puis 50% × 5, 70% × 3, 85% × 2 sur le squat/presse" },
    ],
  },
  full: {
    label: "Corps entier",
    steps: [
      { duration: 300, label: "Cardio général", desc: "5 min vélo à allure modérée, monte progressivement" },
      { duration: 90, label: "Mobilité globale", desc: "Cat-cow × 10, world's greatest stretch × 5/côté, shoulder dislocates × 10" },
      { duration: 60, label: "Activation", desc: "Glute bridges × 15, band pull-apart × 15" },
      { duration: 120, label: "Montée en charge", desc: "Barre vide × 10, puis séries de montée sur le 1er exo" },
    ],
  },
};

// Détermine le type d'échauffement selon les muscles dominants de la séance
const getWarmupType = (sessionTemplate) => {
  const muscles = {};
  sessionTemplate.exercises.forEach(ex => {
    const meta = EXERCISE_LIBRARY.find(e => e.id === ex.id);
    if (!meta) return;
    Object.entries(meta.muscles || {}).forEach(([m, w]) => { muscles[m] = (muscles[m] || 0) + w * ex.sets; });
  });
  const lowerMuscles = ["quadriceps", "ischios", "fessiers", "mollets"];
  const upperMuscles = ["pecs", "dos", "epaules_avant", "epaules_lateral", "epaules_arriere", "biceps", "triceps"];
  const lowerVol = lowerMuscles.reduce((a, m) => a + (muscles[m] || 0), 0);
  const upperVol = upperMuscles.reduce((a, m) => a + (muscles[m] || 0), 0);
  if (lowerVol > upperVol * 1.5) return "lower";
  if (upperVol > lowerVol * 1.5) return "upper";
  return "full";
};

const CALIBRATION_EXERCISES = ["bench_machine", "hack_squat", "leg_press", "shoulder_press_machine", "chest_supported_row"];

// ═══════════════════════════════════════════════════════════════
// HELPERS
// ═══════════════════════════════════════════════════════════════
const getExMeta = (id) => FULL_EXERCISE_LIBRARY.find((e) => e.id === id) || { name: id, category: "?", type: "isolation", muscles: {} };
const getProgressionIncrement = (type) => type === "compound_lower" ? 5 : 2.5;
const todayKey = () => new Date().toISOString().split("T")[0];
const daysBetween = (d1, d2) => Math.floor((new Date(d2) - new Date(d1)) / 86400000);

const shouldProgressLoad = (history, exerciseId, repsMax, rpeTarget) => {
  const relevant = history.filter(s => !s.isTest && s.exercises.some(e => e.id === exerciseId))
    .sort((a, b) => new Date(b.date) - new Date(a.date)).slice(0, 2);
  if (relevant.length < 2) return false;
  return relevant.every(session => {
    const ex = session.exercises.find(e => e.id === exerciseId);
    if (!ex || !ex.sets || ex.sets.length === 0) return false;
    return ex.sets.every(s => s.reps >= repsMax && s.rpe <= rpeTarget);
  });
};

const getLastLoad = (history, exerciseId, baselines = {}) => {
  for (const session of history.slice().sort((a, b) => new Date(b.date) - new Date(a.date))) {
    if (session.isTest) continue;
    const ex = session.exercises.find(e => e.id === exerciseId);
    if (ex && ex.sets && ex.sets.length > 0) {
      const loads = ex.sets.map(s => s.load).filter(l => l > 0);
      if (loads.length > 0) return Math.max(...loads);
    }
  }
  return baselines[exerciseId] || null;
};

// Stagnation : même charge max sur 3 dernières séances sans progression de reps moyennes
const detectStagnation = (history, exerciseId) => {
  const relevant = history.filter(s => !s.isTest && s.exercises.some(e => e.id === exerciseId))
    .sort((a, b) => new Date(b.date) - new Date(a.date)).slice(0, 3);
  if (relevant.length < 3) return false;
  const maxLoads = relevant.map(s => {
    const ex = s.exercises.find(e => e.id === exerciseId);
    return Math.max(...ex.sets.map(set => set.load || 0));
  });
  if (!maxLoads.every(l => l === maxLoads[0])) return false;
  const avgReps = relevant.map(s => {
    const ex = s.exercises.find(e => e.id === exerciseId);
    const reps = ex.sets.map(set => set.reps || 0);
    return reps.reduce((a, b) => a + b, 0) / reps.length;
  });
  return avgReps[0] <= avgReps[avgReps.length - 1];
};

// ═══════════════════════════════════════════════════════════════
// VALIDATION DES INPUTS (plafonds réalistes)
// ═══════════════════════════════════════════════════════════════
const LIMITS = {
  load: { min: 0, max: 500 },        // kg de charge
  reps: { min: 0, max: 50 },         // répétitions par série
  rpe: { min: 0, max: 10 },          // RPE
  sets: { min: 1, max: 10 },         // nombre de séries
  rest: { min: 15, max: 600 },       // secondes de repos
  weight: { min: 30, max: 250 },     // poids corps
  waist: { min: 50, max: 150 },      // tour de taille
};

const clamp = (value, kind) => {
  const v = parseFloat(value);
  if (isNaN(v)) return 0;
  const { min, max } = LIMITS[kind] || { min: 0, max: Infinity };
  return Math.min(Math.max(v, min), max);
};

// Warnings soft pour valeurs suspectes (pas bloquants)
const suspiciousInput = (kind, value) => {
  if (kind === "load" && value > 300) return "Charge très élevée — vérifie que c'est bien des kg";
  if (kind === "reps" && value > 30) return "Beaucoup de reps — sûr ?";
  if (kind === "weight" && (value < 40 || value > 200)) return "Poids corps inhabituel — vérifie";
  if (kind === "waist" && (value < 55 || value > 130)) return "Tour de taille inhabituel — vérifie";
  return null;
};

// Epley devient peu fiable au-delà de 10 reps → on clamp à 10 pour éviter la surestimation
const estimate1RM = (weight, reps) => {
  const clampedReps = Math.min(reps || 0, 10);
  return weight * (1 + clampedReps / 30);
};
const workingLoadFrom1RM = (oneRM) => Math.round((oneRM * 0.75) / 2.5) * 2.5;

const getBest1RMHistory = (history, exerciseId) => {
  return history.filter(s => !s.isTest && s.exercises.some(e => e.id === exerciseId))
    .sort((a, b) => new Date(a.date) - new Date(b.date))
    .map(s => {
      const ex = s.exercises.find(e => e.id === exerciseId);
      const best = ex.sets.reduce((max, set) => {
        const v = estimate1RM(set.load || 0, set.reps || 0);
        return v > max ? v : max;
      }, 0);
      return { date: new Date(s.date).toLocaleDateString("fr-FR", { day: "2-digit", month: "2-digit" }), value: Math.round(best) };
    });
};

const calcVolume = (session) =>
  session.exercises.reduce((acc, ex) => acc + (ex.sets || []).reduce((s, set) => s + (set.load || 0) * (set.reps || 0), 0), 0);

const calcMuscleVolume = (history, days = 7) => {
  const cutoff = new Date();
  cutoff.setDate(cutoff.getDate() - days);
  const result = {};
  MUSCLE_GROUPS.forEach(g => result[g.id] = 0);
  history.filter(s => !s.isTest && new Date(s.date) >= cutoff).forEach(session => {
    session.exercises.forEach(ex => {
      const meta = getExMeta(ex.id);
      const effectiveSets = ex.sets.filter(set => (set.rpe || 0) >= 6).length;
      Object.entries(meta.muscles || {}).forEach(([muscle, weight]) => {
        if (result[muscle] !== undefined) result[muscle] += effectiveSets * weight;
      });
    });
  });
  Object.keys(result).forEach(k => result[k] = Math.round(result[k] * 10) / 10);
  return result;
};

const shouldDeload = (history) => {
  if (history.filter(s => !s.isTest).length < 12) return false;
  const lastDeload = history.find(s => s.isDeload);
  const daysSinceDeload = lastDeload ? (Date.now() - new Date(lastDeload.date)) / 86400000 : Infinity;
  return daysSinceDeload >= 28;
};

const getNextSessionType = (history, rotation) => {
  if (!rotation || rotation.length === 0) return null;
  const recent = history.filter(s => !s.isDeload && !s.isTest).slice(-rotation.length);
  if (recent.length === 0) return rotation[0];
  const lastType = recent[recent.length - 1].type;
  const idx = rotation.indexOf(lastType);
  // Si le dernier type n'est pas dans la rotation actuelle (changement de split), redémarre au premier
  if (idx === -1) return rotation[0];
  return rotation[(idx + 1) % rotation.length];
};

const isCalibrationWeek = (history) => history.filter(s => !s.isDeload && !s.isTest).length < 3;

const avgReadiness = (r) => r ? Math.round(((r.sleep + r.energy + (10 - r.soreness) + r.motivation) / 4) * 10) / 10 : null;

// STORAGE
// ═══════════════════════════════════════════════════════════════
// PROFILS — un profil "Réel" (garde les clés historiques bertrand:*
// pour ne jamais perdre les données existantes) + des profils de
// test optionnels, chacun isolé sous sa propre clé iron:<id>:*
// ═══════════════════════════════════════════════════════════════
const DEFAULT_PROFILE_ID = "bertrand";
const PROFILES_LIST_KEY = "iron:profiles";
const ACTIVE_PROFILE_ID_KEY = "iron:activeProfileId";

const getProfilesList = () => {
  try {
    const raw = localStorage.getItem(PROFILES_LIST_KEY);
    const list = raw ? JSON.parse(raw) : [];
    if (!list.some((p) => p.id === DEFAULT_PROFILE_ID)) list.unshift({ id: DEFAULT_PROFILE_ID, name: "Réel" });
    return list;
  } catch {
    return [{ id: DEFAULT_PROFILE_ID, name: "Réel" }];
  }
};
const saveProfilesList = (list) => { try { localStorage.setItem(PROFILES_LIST_KEY, JSON.stringify(list)); } catch {} };
const getActiveProfileId = () => { try { return localStorage.getItem(ACTIVE_PROFILE_ID_KEY) || DEFAULT_PROFILE_ID; } catch { return DEFAULT_PROFILE_ID; } };
const setActiveProfileId = (id) => { try { localStorage.setItem(ACTIVE_PROFILE_ID_KEY, id); } catch {} };

const createTestProfile = (name) => {
  const list = getProfilesList();
  const id = "test" + Date.now().toString(36) + Math.random().toString(36).slice(2, 5);
  list.push({ id, name: (name || "").trim() || "Profil test" });
  saveProfilesList(list);
  return id;
};

const deleteTestProfile = (id) => {
  if (id === DEFAULT_PROFILE_ID) return; // le profil réel n'est jamais supprimable ici
  ["history", "profile", "body", "photos", "backup", "lastBackup"].forEach((base) => {
    try { localStorage.removeItem(`iron:${id}:${base}`); } catch {}
  });
  saveProfilesList(getProfilesList().filter((p) => p.id !== id));
};

const switchToProfile = (id) => { setActiveProfileId(id); window.location.reload(); };

const ACTIVE_PROFILE_ID = getActiveProfileId();
const storageKey = (base) => (ACTIVE_PROFILE_ID === DEFAULT_PROFILE_ID ? `bertrand:${base}` : `iron:${ACTIVE_PROFILE_ID}:${base}`);

const KEY_HISTORY = storageKey("history");
const KEY_PROFILE = storageKey("profile");
const KEY_BODY = storageKey("body");
const KEY_PHOTOS = storageKey("photos");
const KEY_BACKUP = storageKey("backup");        // backup auto hebdo
const KEY_LAST_BACKUP = storageKey("lastBackup"); // timestamp du dernier backup

const BACKUP_INTERVAL_DAYS = 7;

const loadJSON = async (key, fallback = null) => {
  try {
    const val = localStorage.getItem(key);
    return val ? JSON.parse(val) : fallback;
  } catch { return fallback; }
};
const saveJSON = async (key, data) => {
  try { localStorage.setItem(key, JSON.stringify(data)); }
  catch (e) { console.error("Save error:", e); }
};

// Migration profils v1 (single program) vers v2 (multi-programmes)
const migrateProfile = (p) => {
  if (!p) return p;
  if (p.programs && p.activeSplit) return p; // déjà v2
  // v1 → v2
  const programs = {};
  Object.keys(SPLITS).forEach(splitKey => { programs[splitKey] = SPLITS[splitKey].sessions; });
  // Si l'utilisateur avait customisé push/pull/legs, on les garde dans le split ppl
  if (p.program && p.program.push) programs.ppl = p.program;
  return { ...p, programs, activeSplit: "ppl", program: undefined };
};

// Récupère le programme actif (sessions + rotation)
const getActiveProgram = (profile) => {
  if (!profile) return { sessions: SPLITS.ppl.sessions, rotation: SPLITS.ppl.rotation, splitKey: "ppl" };
  const splitKey = profile.activeSplit || "ppl";
  const sessions = profile.programs?.[splitKey] || SPLITS[splitKey]?.sessions || SPLITS.ppl.sessions;
  const rotation = SPLITS[splitKey]?.rotation || Object.keys(sessions);
  return { sessions, rotation, splitKey };
};

// ═══════════════════════════════════════════════════════════════
// EXPORT / IMPORT / BACKUP
// ═══════════════════════════════════════════════════════════════
const APP_VERSION = "1.0";

const buildExport = ({ history, profile, bodyData, photos }) => ({
  version: APP_VERSION,
  exportedAt: new Date().toISOString(),
  history, profile, bodyData, photos,
});

const downloadJSON = (data, filename) => {
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
};

const validateImport = (data) => {
  if (!data || typeof data !== "object") return "Fichier invalide";
  if (!data.version) return "Fichier non reconnu (pas de version)";
  if (!Array.isArray(data.history)) return "Historique invalide";
  if (data.profile && typeof data.profile !== "object") return "Profil invalide";
  if (data.bodyData && !Array.isArray(data.bodyData)) return "Mesures corps invalides";
  if (data.photos && !Array.isArray(data.photos)) return "Photos invalides";
  return null;
};

// Backup silencieux en tâche de fond
const autoBackup = async (state) => {
  const last = await loadJSON(KEY_LAST_BACKUP);
  const now = Date.now();
  if (last && (now - last) < BACKUP_INTERVAL_DAYS * 86400000) return false;
  // Pour économiser le storage : backup sans photos (trop lourd) → photos gardées à part dans KEY_PHOTOS
  const backup = buildExport({ ...state, photos: [] });
  await saveJSON(KEY_BACKUP, backup);
  await saveJSON(KEY_LAST_BACKUP, now);
  return true;
};

// ═══════════════════════════════════════════════════════════════
// COMPOSANTS DE BASE
// ═══════════════════════════════════════════════════════════════
const RpeSelector = ({ value, onChange, disabled }) => (
  <div className="flex gap-1">
    {[6, 7, 8, 9, 10].map(n => (
      <button key={n} onClick={() => !disabled && onChange(n)}
        className={`flex-1 py-2 rounded-md text-sm font-mono font-bold transition-all ${
          value === n
            ? n >= 9 ? "bg-red-500 text-white scale-105"
            : n >= 8 ? "bg-orange-500 text-white scale-105"
            : "bg-amber-400 text-black scale-105"
            : "bg-stone-800 text-stone-500"
        }`}>{n}</button>
    ))}
  </div>
);

const NumInput = ({ value, onChange, step = 2.5, disabled, className = "", kind = null }) => {
  const applyChange = (newVal) => {
    if (kind) onChange(clamp(newVal, kind));
    else onChange(Math.max(0, newVal));
  };
  const warning = kind && value ? suspiciousInput(kind, value) : null;
  return (
    <div className={`${className}`}>
      <div className="flex items-center gap-1">
        <button onClick={() => applyChange((value || 0) - step)} className="w-7 h-7 bg-stone-800 rounded text-white disabled:opacity-30 shrink-0" disabled={disabled}>
          <Minus size={14} className="mx-auto" />
        </button>
        <input type="number" value={value || ""} onChange={e => applyChange(parseFloat(e.target.value) || 0)}
          className={`flex-1 min-w-0 w-0 bg-stone-800 text-center font-mono font-bold py-1 rounded text-white disabled:opacity-60 ${warning ? "ring-1 ring-orange-500" : ""}`} disabled={disabled} step={step} />
        <button onClick={() => applyChange((value || 0) + step)} className="w-7 h-7 bg-stone-800 rounded text-white disabled:opacity-30 shrink-0" disabled={disabled}>
          <Plus size={14} className="mx-auto" />
        </button>
      </div>
      {warning && <div className="text-[10px] text-orange-400 mt-1 flex items-center gap-1"><AlertCircle size={10} />{warning}</div>}
    </div>
  );
};

const Slider = ({ value, onChange, label, icon: Icon, invert = false }) => {
  const pct = (value / 10) * 100;
  return (
    <div>
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-2">
          <Icon size={16} className="text-amber-500" />
          <div className="text-sm font-bold">{label}</div>
        </div>
        <div className="font-mono font-black text-lg text-amber-500">{value}<span className="text-stone-600 text-xs">/10</span></div>
      </div>
      <input type="range" min="0" max="10" value={value} onChange={e => onChange(parseInt(e.target.value))}
        className="w-full h-2 rounded-lg appearance-none cursor-pointer"
        style={{ background: `linear-gradient(to right, rgb(245 158 11) 0%, rgb(245 158 11) ${pct}%, rgb(41 37 36) ${pct}%, rgb(41 37 36) 100%)` }} />
      {invert && <div className="text-[9px] text-stone-500 mt-1">0 = aucune · 10 = sévères</div>}
    </div>
  );
};

const RestTimer = ({ seconds, onDone }) => {
  const [remaining, setRemaining] = useState(seconds);
  const [running, setRunning] = useState(true);
  useEffect(() => {
    if (!running) return;
    const t = setInterval(() => setRemaining(r => r - 1), 1000);
    return () => clearInterval(t);
  }, [running]);
  useEffect(() => {
    if (remaining === 0 && running && navigator.vibrate) navigator.vibrate([200, 100, 200]);
  }, [remaining, running]);
  const mins = Math.floor(Math.abs(remaining) / 60);
  const secs = Math.abs(remaining) % 60;
  const pct = Math.min(100, ((seconds - remaining) / seconds) * 100);
  return (
    <div className="fixed bottom-0 left-0 right-0 bg-black border-t-2 border-amber-500 p-4 z-50 shadow-2xl">
      <div className="max-w-md mx-auto">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-2 text-amber-500"><Timer size={20} /><span className="text-xs font-bold uppercase tracking-widest">Repos</span></div>
          <button onClick={onDone} className="text-stone-400"><X size={20} /></button>
        </div>
        <div className={`text-5xl font-mono font-black tabular-nums text-center mb-2 ${remaining < 0 ? "text-red-500" : "text-white"}`}>
          {remaining < 0 ? "+" : ""}{String(mins).padStart(2, "0")}:{String(secs).padStart(2, "0")}
        </div>
        <div className="h-1 bg-stone-800 rounded overflow-hidden">
          <div className="h-full bg-gradient-to-r from-amber-500 to-red-500 transition-all duration-1000" style={{ width: `${pct}%` }} />
        </div>
        <div className="flex gap-2 mt-3">
          <button onClick={() => setRunning(!running)} className="flex-1 py-2 bg-stone-800 text-white rounded font-bold text-sm">{running ? "Pause" : "Reprendre"}</button>
          <button onClick={() => setRemaining(r => r + 30)} className="flex-1 py-2 bg-stone-800 text-white rounded font-bold text-sm">+30s</button>
          <button onClick={onDone} className="flex-1 py-2 bg-amber-500 text-black rounded font-bold text-sm">Skip</button>
        </div>
      </div>
    </div>
  );
};

// ═══════════════════════════════════════════════════════════════
// ONBOARDING
// ═══════════════════════════════════════════════════════════════
const OnboardingScreen = ({ onComplete }) => {
  const [mode, setMode] = useState(null);
  const [name, setName] = useState("");
  const [nameConfirmed, setNameConfirmed] = useState(false);
  const [baselines, setBaselines] = useState({});
  const mainLifts = [
    { id: "bench_machine", hint: "ex: 50" }, { id: "bench_incline_machine", hint: "ex: 40" },
    { id: "chest_press_machine", hint: "ex: 55" }, { id: "shoulder_press_machine", hint: "ex: 35" },
    { id: "lateral_machine", hint: "ex: 15" }, { id: "lat_pulldown_machine", hint: "ex: 55" },
    { id: "chest_supported_row", hint: "ex: 50" }, { id: "cable_row", hint: "ex: 55" },
    { id: "curl_machine", hint: "ex: 25" }, { id: "triceps_pulley", hint: "ex: 25" },
    { id: "hack_squat", hint: "ex: 80" }, { id: "leg_press", hint: "ex: 150" },
    { id: "leg_curl", hint: "ex: 40" }, { id: "leg_extension", hint: "ex: 50" },
    { id: "calf_raise", hint: "ex: 60" },
  ];

  if (!nameConfirmed) {
    return (
      <div className="min-h-screen bg-stone-950 text-white p-6 flex flex-col">
        <div className="flex-1 flex flex-col justify-center max-w-md mx-auto w-full">
          <div className="text-[10px] text-amber-500 font-black uppercase tracking-[0.4em] mb-2">Bienvenue</div>
          <h1 className="text-4xl font-black leading-none mb-2">Comment tu<br /><span className="text-amber-500">t'appelles ?</span></h1>
          <p className="text-stone-400 mb-8 text-sm">Juste pour personnaliser. Tu peux laisser vide.</p>
          <input
            type="text"
            value={name}
            onChange={e => setName(e.target.value)}
            placeholder="Ton prénom"
            autoFocus
            maxLength={30}
            className="w-full bg-stone-900 border border-stone-800 rounded-xl p-4 text-lg font-bold text-white placeholder-stone-600 mb-4 focus:border-amber-500 focus:outline-none"
          />
          <button onClick={() => setNameConfirmed(true)} className="w-full py-4 bg-amber-500 text-black rounded-xl font-black">
            Continuer
          </button>
        </div>
      </div>
    );
  }

  if (mode === null) {
    return (
      <div className="min-h-screen bg-stone-950 text-white p-6 flex flex-col">
        <div className="flex-1 flex flex-col justify-center max-w-md mx-auto w-full">
          <div className="text-[10px] text-amber-500 font-black uppercase tracking-[0.4em] mb-2">Bienvenue</div>
          <h1 className="text-4xl font-black leading-none mb-2">Salut{name ? <> <span className="text-amber-500">{name}.</span></> : <> <span className="text-amber-500">toi.</span></>}</h1>
          <p className="text-stone-400 mb-8 text-sm">On calibre ton programme. Comment tu veux commencer ?</p>
          <div className="space-y-3">
            <button onClick={() => setMode("manual")} className="w-full bg-gradient-to-br from-amber-500 to-amber-600 text-black rounded-2xl p-5 text-left active:scale-[0.98]">
              <div className="flex items-center gap-3 mb-2"><Edit3 size={24} /><div className="font-black text-lg">Je saisis mes charges</div></div>
              <div className="text-xs font-bold opacity-70">Tu connais tes charges → tu les rentres (~2 min)</div>
            </button>
            <button onClick={() => setMode("test")} className="w-full bg-stone-900 border border-stone-700 rounded-2xl p-5 text-left active:scale-[0.98]">
              <div className="flex items-center gap-3 mb-2"><Zap size={24} className="text-amber-500" /><div className="font-black text-lg">Séance test de calibration</div></div>
              <div className="text-xs text-stone-400">Montée + AMRAP sur les 5 exos clés (~40 min)</div>
            </button>
            <button onClick={() => setMode("skip")} className="w-full bg-stone-900/50 border border-stone-800 rounded-2xl p-4 text-left">
              <div className="font-bold text-sm text-stone-400">Commencer sans calibrer</div>
              <div className="text-[11px] text-stone-500 mt-1">Tu règleras pendant tes séances</div>
            </button>
          </div>
        </div>
      </div>
    );
  }
  if (mode === "skip") { onComplete({ baselines: {}, mode: "skip", name }); return null; }
  if (mode === "test") { onComplete({ baselines: {}, mode: "test", name }); return null; }

  return (
    <div className="min-h-screen bg-stone-950 text-white pb-32 max-w-md mx-auto">
      <div className="sticky top-0 bg-stone-950/95 backdrop-blur border-b border-stone-800 p-4 z-40">
        <div className="flex items-center justify-between">
          <button onClick={() => setMode(null)} className="text-stone-400"><ChevronLeft size={20} /></button>
          <div className="text-xs font-bold uppercase tracking-widest">Tes charges</div>
          <div className="w-5"></div>
        </div>
      </div>
      <div className="px-5 py-6">
        <p className="text-stone-400 text-sm mb-6">Rentre tes charges de <span className="text-amber-500 font-bold">travail</span> (pas les 1RM). Laisse vide si inconnu.</p>
        <div className="space-y-3">
          {mainLifts.map(lift => {
            const meta = getExMeta(lift.id);
            return (
              <div key={lift.id} className="bg-stone-900 rounded-xl p-3 border border-stone-800 flex items-center gap-3">
                <div className="flex-1 min-w-0">
                  <div className="font-bold text-sm truncate">{meta.name}</div>
                  <div className="text-[10px] text-stone-500">{lift.hint}</div>
                </div>
                <div className="w-28 shrink-0"><NumInput value={baselines[lift.id]} onChange={v => setBaselines({ ...baselines, [lift.id]: v })} kind="load" /></div>
                <div className="text-xs text-stone-500 font-mono">kg</div>
              </div>
            );
          })}
        </div>
      </div>
      <div className="fixed bottom-0 left-0 right-0 bg-stone-950/95 backdrop-blur border-t border-stone-800 p-4">
        <div className="max-w-md mx-auto">
          <button onClick={() => onComplete({ baselines, mode: "manual", name })} className="w-full py-4 bg-amber-500 text-black rounded-xl font-black">Enregistrer et commencer</button>
          <div className="text-[10px] text-stone-500 text-center mt-2">{Object.keys(baselines).filter(k => baselines[k] > 0).length} exos renseignés</div>
        </div>
      </div>
    </div>
  );
};

// ═══════════════════════════════════════════════════════════════
// SÉANCE TEST
// ═══════════════════════════════════════════════════════════════
const CalibrationTestScreen = ({ onFinish, onCancel }) => {
  const [current, setCurrent] = useState(0);
  const [data, setData] = useState({});
  const [showTimer, setShowTimer] = useState(null);
  const tests = CALIBRATION_EXERCISES.map(id => ({ id, ...getExMeta(id) }));
  const updateData = (exId, field, value) => setData(prev => ({ ...prev, [exId]: { ...(prev[exId] || {}), [field]: value } }));

  const finishTest = () => {
    const baselines = {};
    tests.forEach(t => {
      const d = data[t.id];
      if (d && d.amrapLoad && d.amrapReps) baselines[t.id] = workingLoadFrom1RM(estimate1RM(d.amrapLoad, d.amrapReps));
    });
    onFinish(baselines);
  };

  const test = tests[current];
  const d = data[test.id] || {};
  const canNext = d.amrapLoad > 0 && d.amrapReps > 0;
  const estimatedWorking = d.amrapLoad && d.amrapReps ? workingLoadFrom1RM(estimate1RM(d.amrapLoad, d.amrapReps)) : null;

  return (
    <div className="min-h-screen bg-stone-950 text-white pb-24 max-w-md mx-auto">
      <div className="sticky top-0 bg-stone-950/95 backdrop-blur border-b border-stone-800 p-4 z-40">
        <div className="flex items-center justify-between">
          <button onClick={onCancel} className="text-stone-400 text-sm">Annuler</button>
          <div className="text-center">
            <div className="text-[10px] text-amber-500 font-bold uppercase tracking-[0.3em]">Séance test</div>
            <div className="text-xs font-bold text-stone-400">{current + 1} / {tests.length}</div>
          </div>
          <div className="w-12"></div>
        </div>
        <div className="mt-2 h-1 bg-stone-800 rounded overflow-hidden">
          <div className="h-full bg-amber-500 transition-all" style={{ width: `${(current / tests.length) * 100}%` }} />
        </div>
      </div>
      <div className="px-5 py-6">
        <div className="text-[10px] text-stone-500 uppercase tracking-widest font-bold">{test.category}</div>
        <h2 className="text-3xl font-black leading-tight mb-4">{test.name}</h2>
        <div className="bg-amber-950/30 border border-amber-900/50 rounded-xl p-4 mb-5">
          <div className="flex gap-2">
            <Target size={18} className="text-amber-500 shrink-0 mt-0.5" />
            <div className="text-xs text-amber-200/90 leading-relaxed">
              <div className="font-bold text-amber-400 mb-1">Protocole</div>
              2-3 séries de <span className="font-bold">montée en charge</span> (5 reps léger → modéré).
              Puis <span className="font-bold">AMRAP</span> à charge estimée pour 6-10 reps. Arrête à RPE 9.
            </div>
          </div>
        </div>
        <div className="bg-stone-900 rounded-xl p-4 border border-stone-800 mb-4">
          <div className="text-[10px] text-stone-500 uppercase tracking-widest font-bold mb-3">Montée (optionnel)</div>
          {[0, 1, 2].map(i => (
            <div key={i} className="flex items-center gap-2 mb-2 last:mb-0">
              <div className="text-stone-500 font-mono text-xs w-16 shrink-0">Série {i + 1}</div>
              <div className="flex-1 min-w-0"><NumInput value={d[`warmup${i}`]} onChange={v => updateData(test.id, `warmup${i}`, v)} kind="load" /></div>
              <div className="text-xs text-stone-500 font-mono">kg</div>
            </div>
          ))}
          <button onClick={() => setShowTimer({ seconds: 180, key: Date.now() })} className="mt-3 w-full py-2 bg-stone-800 text-stone-300 rounded text-xs font-bold">
            <Timer size={14} className="inline mr-1" /> Timer 3 min
          </button>
        </div>
        <div className="bg-gradient-to-br from-amber-950/40 to-stone-900 rounded-xl p-5 border-2 border-amber-500/50">
          <div className="flex items-center gap-2 mb-3">
            <Zap size={18} className="text-amber-500" />
            <div className="font-black uppercase tracking-widest text-sm">Série AMRAP</div>
          </div>
          <div className="space-y-3">
            <div>
              <div className="text-[10px] text-stone-500 uppercase tracking-widest mb-2 font-bold">Charge</div>
              <NumInput value={d.amrapLoad} onChange={v => updateData(test.id, "amrapLoad", v)} kind="load" />
            </div>
            <div>
              <div className="text-[10px] text-stone-500 uppercase tracking-widest mb-2 font-bold">Reps effectuées</div>
              <NumInput value={d.amrapReps} onChange={v => updateData(test.id, "amrapReps", v)} step={1} kind="reps" />
            </div>
          </div>
          {estimatedWorking && (
            <div className="mt-4 p-3 bg-stone-950/70 rounded-lg">
              <div className="text-[10px] text-stone-500 uppercase tracking-widest font-bold">Charge de travail estimée</div>
              <div className="text-3xl font-black font-mono text-amber-500">{estimatedWorking} kg</div>
              <div className="text-[10px] text-stone-500">~75% du 1RM estimé à {Math.round(estimate1RM(d.amrapLoad, d.amrapReps))} kg</div>
            </div>
          )}
        </div>
        <div className="flex gap-2 mt-6">
          {current > 0 && <button onClick={() => setCurrent(current - 1)} className="flex-1 py-3 bg-stone-800 rounded-xl font-bold">Précédent</button>}
          {current < tests.length - 1 ? (
            <button onClick={() => setCurrent(current + 1)} disabled={!canNext} className="flex-1 py-3 bg-amber-500 text-black rounded-xl font-black disabled:opacity-30">Suivant</button>
          ) : (
            <button onClick={finishTest} disabled={!canNext} className="flex-1 py-3 bg-amber-500 text-black rounded-xl font-black disabled:opacity-30">Finir et calibrer</button>
          )}
        </div>
        <button onClick={() => { if (current < tests.length - 1) setCurrent(current + 1); else finishTest(); }} className="w-full mt-2 text-xs text-stone-500 py-2">Passer cet exercice</button>
      </div>
      {showTimer && <RestTimer key={showTimer.key} seconds={showTimer.seconds} onDone={() => setShowTimer(null)} />}
    </div>
  );
};

// ═══════════════════════════════════════════════════════════════
// SÉANCE ÉDITEUR
// ═══════════════════════════════════════════════════════════════
const SessionEditor = ({ sessionKey, session, onSave, onCancel }) => {
  const [name, setName] = useState(session.name);
  const [icon, setIcon] = useState(session.icon);
  const [exercises, setExercises] = useState([...session.exercises]);
  const [showLibrary, setShowLibrary] = useState(false);
  const [equipFilter, setEquipFilter] = useState("all");
  const [search, setSearch] = useState("");
  const [infoEx, setInfoEx] = useState(null);
  const updateEx = (i, field, value) => setExercises(prev => prev.map((ex, idx) => idx === i ? { ...ex, [field]: value } : ex));
  const removeEx = (i) => setExercises(prev => prev.filter((_, idx) => idx !== i));
  const moveEx = (i, dir) => {
    const newIdx = i + dir;
    if (newIdx < 0 || newIdx >= exercises.length) return;
    const next = [...exercises];
    [next[i], next[newIdx]] = [next[newIdx], next[i]];
    setExercises(next);
  };
  const addExercise = (exId) => {
    const meta = getExMeta(exId);
    const isCompound = meta.type.startsWith("compound");
    setExercises([...exercises, { id: exId, sets: 3, repsMin: isCompound ? 6 : 10, repsMax: isCompound ? 8 : 12, rpeTarget: 8, rest: isCompound ? 150 : 90 }]);
    setShowLibrary(false);
    setSearch("");
  };

  if (showLibrary) {
    const searching = search.trim().length > 0;
    const searchTerm = normalizeSearch(search.trim());
    const sourceList = searching ? FULL_EXERCISE_LIBRARY : EXERCISE_LIBRARY;
    let filtered = equipFilter === "all" ? sourceList : sourceList.filter(ex => ex.equipment === equipFilter);
    if (searching) filtered = filtered.filter(ex => normalizeSearch(ex.name).includes(searchTerm));
    const capped = searching ? filtered.slice(0, 80) : filtered;
    const byCategory = {};
    capped.forEach(ex => { if (!byCategory[ex.category]) byCategory[ex.category] = []; byCategory[ex.category].push(ex); });
    const equipOptions = [
      { id: "all", label: "Tout" },
      { id: "machine", label: "Machine" },
      { id: "smith", label: "Smith" },
      { id: "haltere", label: "Haltères" },
      { id: "barre", label: "Barre" },
      { id: "poulie", label: "Poulie" },
      { id: "poids_corps", label: "Poids corps" },
      { id: "kettlebell", label: "Kettlebell" },
      { id: "bande", label: "Élastique" },
      { id: "cardio_machine", label: "Cardio" },
      { id: "accessoire", label: "Accessoire" },
    ];
    return (
      <div className="min-h-screen bg-stone-950 text-white pb-8 max-w-md mx-auto">
        <div className="sticky top-0 bg-stone-950/95 backdrop-blur border-b border-stone-800 p-4 z-40">
          <div className="flex items-center justify-between mb-3">
            <button onClick={() => setShowLibrary(false)} className="text-stone-400"><ChevronLeft size={20} /></button>
            <div className="text-xs font-bold uppercase tracking-widest">Ajouter un exercice</div>
            <div className="w-5"></div>
          </div>
          <div className="relative mb-3">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-stone-500" />
            <input
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="Chercher parmi 1400+ exercices…"
              className="w-full bg-stone-800 rounded-lg py-2 pl-8 pr-3 text-sm placeholder:text-stone-500"
            />
          </div>
          <div className="flex gap-1 overflow-x-auto -mx-1 px-1 pb-1" style={{ scrollbarWidth: "none" }}>
            {equipOptions.map(opt => (
              <button key={opt.id} onClick={() => setEquipFilter(opt.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold whitespace-nowrap ${equipFilter === opt.id ? "bg-amber-500 text-black" : "bg-stone-800 text-stone-400"}`}>
                {opt.label}
              </button>
            ))}
          </div>
        </div>
        <div className="p-4 space-y-4">
          {!searching && (
            <div className="text-center text-stone-500 text-xs py-1">
              Bibliothèque de base — cherche par nom pour explorer les 1400+ exercices additionnels.
            </div>
          )}
          {Object.keys(byCategory).length === 0 ? (
            <div className="text-center text-stone-500 py-12 text-sm">Aucun exercice pour cette recherche.</div>
          ) : Object.entries(byCategory).map(([cat, items]) => (
            <div key={cat}>
              <div className="text-[10px] text-amber-500 font-black uppercase tracking-[0.3em] mb-2">{cat}</div>
              <div className="bg-stone-900 rounded-xl border border-stone-800 overflow-hidden">
                {items.map((ex, i) => (
                  <div key={ex.id} className={`w-full p-3 flex items-center gap-2 ${i !== 0 ? "border-t border-stone-800" : ""}`}>
                    <button onClick={() => addExercise(ex.id)} className="flex-1 min-w-0 text-left">
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex-1 min-w-0">
                          <div className="font-bold text-sm">{ex.name}</div>
                          <div className="text-[10px] text-stone-500">{ex.type.replace("_", " ")}</div>
                        </div>
                        <div className="px-2 py-0.5 bg-stone-800 rounded text-[9px] font-bold text-stone-400 uppercase tracking-wider shrink-0">
                          {EQUIPMENT_LABELS[ex.equipment] || ex.equipment}
                        </div>
                      </div>
                    </button>
                    {ex.instructions && (
                      <button onClick={() => setInfoEx(ex)} className="text-stone-500 p-1 shrink-0"><Info size={16} /></button>
                    )}
                  </div>
                ))}
              </div>
            </div>
          ))}
          {searching && filtered.length > capped.length && (
            <div className="text-center text-stone-500 text-xs py-2">+{filtered.length - capped.length} autres résultats — affine ta recherche.</div>
          )}
        </div>
        {infoEx && (
          <div className="fixed inset-0 bg-black/80 z-50 flex items-end" onClick={() => setInfoEx(null)}>
            <div className="bg-stone-900 rounded-t-2xl border-t border-stone-800 w-full max-w-md mx-auto max-h-[70vh] overflow-y-auto p-4" onClick={e => e.stopPropagation()}>
              <div className="flex items-center justify-between mb-3">
                <div className="font-bold text-sm">{infoEx.name}</div>
                <button onClick={() => setInfoEx(null)} className="text-stone-500"><X size={18} /></button>
              </div>
              <ol className="space-y-2 text-xs text-stone-300 list-decimal list-inside">
                {infoEx.instructions.map((step, i) => <li key={i}>{step}</li>)}
              </ol>
            </div>
          </div>
        )}
      </div>
    );
  }
  return (
    <div className="min-h-screen bg-stone-950 text-white pb-32 max-w-md mx-auto">
      <div className="sticky top-0 bg-stone-950/95 backdrop-blur border-b border-stone-800 p-4 z-40">
        <div className="flex items-center justify-between">
          <button onClick={onCancel} className="text-stone-400 text-sm">Annuler</button>
          <div className="text-xs font-bold uppercase tracking-widest">Édition</div>
          <button onClick={() => onSave(sessionKey, { name, icon, exercises })} className="text-amber-500 text-sm font-bold">OK</button>
        </div>
      </div>
      <div className="p-4 space-y-4">
        <div className="bg-stone-900 rounded-xl p-4 border border-stone-800">
          <div className="text-[10px] text-stone-500 uppercase tracking-widest mb-2 font-bold">Nom</div>
          <input value={name} onChange={e => setName(e.target.value)} className="w-full bg-stone-800 rounded p-2 font-bold" />
          <div className="text-[10px] text-stone-500 uppercase tracking-widest mt-3 mb-2 font-bold">Icône</div>
          <div className="flex gap-2 flex-wrap">
            {["🔥", "⚡", "🦵", "💪", "🏋️", "🔱", "⚔️", "🎯"].map(e => (
              <button key={e} onClick={() => setIcon(e)} className={`w-10 h-10 text-2xl rounded-lg ${icon === e ? "bg-amber-500" : "bg-stone-800"}`}>{e}</button>
            ))}
          </div>
        </div>
        <div className="space-y-3">
          {exercises.map((ex, i) => {
            const meta = getExMeta(ex.id);
            return (
              <div key={i} className="bg-stone-900 rounded-xl border border-stone-800 overflow-hidden">
                <div className="p-3 border-b border-stone-800 flex items-center gap-2">
                  <div className="flex flex-col gap-0.5">
                    <button onClick={() => moveEx(i, -1)} disabled={i === 0} className="text-stone-500 disabled:opacity-20"><ChevronLeft size={14} className="rotate-90" /></button>
                    <button onClick={() => moveEx(i, 1)} disabled={i === exercises.length - 1} className="text-stone-500 disabled:opacity-20"><ChevronLeft size={14} className="-rotate-90" /></button>
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="font-bold text-sm truncate">{meta.name}</div>
                    <div className="flex items-center gap-2 mt-0.5">
                      <div className="text-[10px] text-stone-500">{meta.category}</div>
                      <div className="px-1.5 py-0.5 bg-stone-800 rounded text-[9px] font-bold text-stone-400 uppercase tracking-wider">{EQUIPMENT_LABELS[meta.equipment] || "—"}</div>
                    </div>
                  </div>
                  <button onClick={() => removeEx(i)} className="text-red-500 p-1"><Trash2 size={16} /></button>
                </div>
                <div className="p-3 grid grid-cols-2 gap-3 text-xs">
                  <div><div className="text-[9px] text-stone-500 uppercase tracking-widest mb-1">Séries</div><NumInput value={ex.sets} onChange={v => updateEx(i, "sets", v)} step={1} kind="sets" /></div>
                  <div><div className="text-[9px] text-stone-500 uppercase tracking-widest mb-1">RPE</div><NumInput value={ex.rpeTarget} onChange={v => updateEx(i, "rpeTarget", v)} step={1} kind="rpe" /></div>
                  <div><div className="text-[9px] text-stone-500 uppercase tracking-widest mb-1">Reps min</div><NumInput value={ex.repsMin} onChange={v => updateEx(i, "repsMin", v)} step={1} kind="reps" /></div>
                  <div><div className="text-[9px] text-stone-500 uppercase tracking-widest mb-1">Reps max</div><NumInput value={ex.repsMax} onChange={v => updateEx(i, "repsMax", v)} step={1} kind="reps" /></div>
                  <div className="col-span-2"><div className="text-[9px] text-stone-500 uppercase tracking-widest mb-1">Repos (sec)</div><NumInput value={ex.rest} onChange={v => updateEx(i, "rest", v)} step={15} kind="rest" /></div>
                </div>
              </div>
            );
          })}
        </div>
        <button onClick={() => setShowLibrary(true)} className="w-full py-4 border-2 border-dashed border-stone-700 rounded-xl text-stone-400 font-bold flex items-center justify-center gap-2">
          <Plus size={18} /> Ajouter un exercice
        </button>
      </div>
    </div>
  );
};

// ═══════════════════════════════════════════════════════════════
// TRACKING CORPS
// ═══════════════════════════════════════════════════════════════
const BodyTrackScreen = ({ bodyData, onSave, onCancel }) => {
  const today = todayKey();
  const todayEntry = bodyData.find(e => e.date === today);
  const [weight, setWeight] = useState(todayEntry?.weight || "");
  const [waist, setWaist] = useState(todayEntry?.waist || "");

  const save = async () => {
    const w = parseFloat(weight);
    const wa = parseFloat(waist);
    // Validation : si saisi, doit être dans une range réaliste
    if (weight && (isNaN(w) || w < LIMITS.weight.min || w > LIMITS.weight.max)) {
      alert(`Poids invalide. Attendu entre ${LIMITS.weight.min} et ${LIMITS.weight.max} kg.`);
      return;
    }
    if (waist && (isNaN(wa) || wa < LIMITS.waist.min || wa > LIMITS.waist.max)) {
      alert(`Tour de taille invalide. Attendu entre ${LIMITS.waist.min} et ${LIMITS.waist.max} cm.`);
      return;
    }
    // Warning soft pour valeurs suspectes
    const wWarn = weight ? suspiciousInput("weight", w) : null;
    const waWarn = waist ? suspiciousInput("waist", wa) : null;
    if (wWarn || waWarn) {
      if (!confirm(`${wWarn || ""}${wWarn && waWarn ? "\n" : ""}${waWarn || ""}\n\nValider quand même ?`)) return;
    }
    const entry = { date: today, weight: weight ? w : null, waist: waist ? wa : null };
    const newData = bodyData.filter(e => e.date !== today);
    if (entry.weight || entry.waist) newData.push(entry);
    newData.sort((a, b) => new Date(b.date) - new Date(a.date));
    await onSave(newData);
  };

  const recent = [...bodyData].sort((a, b) => new Date(b.date) - new Date(a.date)).slice(0, 7);
  const last = recent[0];
  const weekAgo = recent.find(e => daysBetween(e.date, today) >= 6);
  const delta = last && weekAgo && last.weight && weekAgo.weight ? (last.weight - weekAgo.weight).toFixed(1) : null;

  return (
    <div className="min-h-screen bg-stone-950 text-white pb-32 max-w-md mx-auto">
      <div className="sticky top-0 bg-stone-950/95 backdrop-blur border-b border-stone-800 p-4 z-40">
        <div className="flex items-center justify-between">
          <button onClick={onCancel} className="text-stone-400 text-sm">Fermer</button>
          <div className="text-xs font-bold uppercase tracking-widest">Corps</div>
          <button onClick={save} className="text-amber-500 text-sm font-bold">OK</button>
        </div>
      </div>
      <div className="px-5 py-6">
        <div className="text-[10px] text-amber-500 font-black uppercase tracking-[0.4em] mb-1">Daily Check</div>
        <h1 className="text-3xl font-black mb-6">Mesures du jour</h1>
        <div className="bg-gradient-to-br from-amber-950/40 to-stone-900 rounded-2xl p-5 border border-amber-500/30 mb-4">
          <div className="flex items-center gap-2 mb-3">
            <Scale size={18} className="text-amber-500" />
            <div className="text-[10px] font-bold uppercase tracking-widest text-amber-500">Poids de corps</div>
          </div>
          <div className="flex items-end gap-2">
            <input type="number" value={weight} onChange={e => setWeight(e.target.value)} placeholder="0.0"
              className="flex-1 bg-transparent text-5xl font-black font-mono text-white outline-none w-0" step="0.1" />
            <div className="text-2xl font-bold text-stone-500 pb-2">kg</div>
          </div>
          {delta !== null && (
            <div className={`mt-2 text-xs font-bold ${parseFloat(delta) > 0 ? "text-green-400" : parseFloat(delta) < 0 ? "text-red-400" : "text-stone-500"}`}>
              {delta > 0 ? "+" : ""}{delta} kg cette semaine {parseFloat(delta) >= 0.25 && parseFloat(delta) <= 0.6 && "✓ prise de masse propre"}
            </div>
          )}
        </div>
        <div className="bg-stone-900 rounded-2xl p-5 border border-stone-800 mb-6">
          <div className="flex items-center gap-2 mb-3">
            <Target size={18} className="text-stone-400" />
            <div className="text-[10px] font-bold uppercase tracking-widest text-stone-400">Tour de taille</div>
          </div>
          <div className="flex items-end gap-2">
            <input type="number" value={waist} onChange={e => setWaist(e.target.value)} placeholder="0.0"
              className="flex-1 bg-transparent text-4xl font-black font-mono text-white outline-none w-0" step="0.1" />
            <div className="text-xl font-bold text-stone-500 pb-1">cm</div>
          </div>
          <div className="text-[10px] text-stone-500 mt-2">À jeun, debout, au niveau du nombril.</div>
        </div>
        <div className="bg-amber-950/20 border border-amber-900/40 rounded-xl p-4">
          <div className="text-xs text-amber-200/80 leading-relaxed">
            <span className="font-bold text-amber-400">Prise de masse propre</span> : +0.25 à 0.5 kg/semaine. Si le tour de taille monte vite → trop de surplus.
          </div>
        </div>
        {recent.length > 0 && (
          <div className="mt-6">
            <div className="text-[10px] text-stone-500 uppercase tracking-widest font-bold mb-3">7 derniers jours</div>
            <div className="bg-stone-900 rounded-xl border border-stone-800 overflow-hidden">
              {recent.map((e, i) => (
                <div key={e.date} className={`p-3 flex items-center gap-3 text-sm ${i !== 0 ? "border-t border-stone-800" : ""}`}>
                  <div className="text-xs text-stone-500 w-20">{new Date(e.date).toLocaleDateString("fr-FR", { weekday: "short", day: "numeric", month: "short" })}</div>
                  <div className="flex-1 font-mono font-bold">{e.weight ? `${e.weight} kg` : "—"}</div>
                  <div className="font-mono text-stone-400">{e.waist ? `${e.waist} cm` : "—"}</div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

// ═══════════════════════════════════════════════════════════════
// SCORE DE FORME
// ═══════════════════════════════════════════════════════════════
const ReadinessScreen = ({ onSubmit, onSkip }) => {
  const [sleep, setSleep] = useState(7);
  const [energy, setEnergy] = useState(7);
  const [soreness, setSoreness] = useState(3);
  const [motivation, setMotivation] = useState(7);
  const readiness = { sleep, energy, soreness, motivation };
  const score = avgReadiness(readiness);
  const reco = score >= 7.5 ? { label: "En forme", color: "green", msg: "Séance normale, pousse sans retenue." }
    : score >= 5.5 ? { label: "Correct", color: "amber", msg: "Séance normale, reste prudent sur le RPE max." }
    : { label: "Fatigué", color: "red", msg: "L'app réduit auto de 10% les charges compound. Ou fais un deload." };

  return (
    <div className="min-h-screen bg-stone-950 text-white pb-32 max-w-md mx-auto">
      <div className="sticky top-0 bg-stone-950/95 backdrop-blur border-b border-stone-800 p-4 z-40">
        <div className="flex items-center justify-between">
          <button onClick={onSkip} className="text-stone-400 text-sm">Passer</button>
          <div className="text-xs font-bold uppercase tracking-widest">Avant séance</div>
          <div className="w-12"></div>
        </div>
      </div>
      <div className="px-5 py-6">
        <div className="text-[10px] text-amber-500 font-black uppercase tracking-[0.4em] mb-1">Readiness</div>
        <h1 className="text-3xl font-black mb-1">Comment tu te sens ?</h1>
        <p className="text-stone-400 text-sm mb-6">30 secondes. L'app ajuste tes charges selon ton score.</p>
        <div className="space-y-6 bg-stone-900 rounded-2xl p-5 border border-stone-800">
          <Slider value={sleep} onChange={setSleep} label="Qualité du sommeil" icon={Moon} />
          <Slider value={energy} onChange={setEnergy} label="Énergie générale" icon={Battery} />
          <Slider value={soreness} onChange={setSoreness} label="Courbatures" icon={Activity} invert />
          <Slider value={motivation} onChange={setMotivation} label="Motivation" icon={Flame} />
        </div>
        <div className={`mt-6 p-5 rounded-2xl border-2 ${
          reco.color === "green" ? "bg-green-950/40 border-green-700" :
          reco.color === "amber" ? "bg-amber-950/40 border-amber-700" :
          "bg-red-950/40 border-red-700"
        }`}>
          <div className="flex items-center justify-between mb-2">
            <div className={`text-[10px] font-black uppercase tracking-widest ${
              reco.color === "green" ? "text-green-400" : reco.color === "amber" ? "text-amber-400" : "text-red-400"
            }`}>Score de forme</div>
            <div className="text-3xl font-black font-mono">{score}<span className="text-stone-600 text-sm">/10</span></div>
          </div>
          <div className={`font-bold text-lg ${
            reco.color === "green" ? "text-green-300" : reco.color === "amber" ? "text-amber-300" : "text-red-300"
          }`}>{reco.label}</div>
          <div className="text-xs text-stone-300 mt-1">{reco.msg}</div>
        </div>
      </div>
      <div className="fixed bottom-0 left-0 right-0 bg-stone-950/95 backdrop-blur border-t border-stone-800 p-4">
        <div className="max-w-md mx-auto">
          <button onClick={() => onSubmit(readiness)} className="w-full py-4 bg-amber-500 text-black rounded-xl font-black">Commencer la séance</button>
        </div>
      </div>
    </div>
  );
};

// ═══════════════════════════════════════════════════════════════
// PHOTOS
// ═══════════════════════════════════════════════════════════════
const PhotosScreen = ({ photos, onSave, onCancel }) => {
  const fileInput = useRef(null);
  const [viewing, setViewing] = useState(null);

  const compressImage = (file) => new Promise((resolve) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement("canvas");
        const maxDim = 800;
        let { width, height } = img;
        if (width > height && width > maxDim) { height = height * (maxDim / width); width = maxDim; }
        else if (height > maxDim) { width = width * (maxDim / height); height = maxDim; }
        canvas.width = width; canvas.height = height;
        canvas.getContext("2d").drawImage(img, 0, 0, width, height);
        resolve(canvas.toDataURL("image/jpeg", 0.7));
      };
      img.src = e.target.result;
    };
    reader.readAsDataURL(file);
  });

  const handleUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const dataUrl = await compressImage(file);
    const newPhotos = [{ date: new Date().toISOString(), image: dataUrl }, ...photos];
    await onSave(newPhotos);
  };

  const deletePhoto = async (date) => {
    if (!confirm("Supprimer cette photo ?")) return;
    await onSave(photos.filter(p => p.date !== date));
    setViewing(null);
  };

  const lastPhoto = photos[0];
  const daysSinceLast = lastPhoto ? daysBetween(lastPhoto.date, new Date().toISOString()) : null;
  const overdue = daysSinceLast === null || daysSinceLast >= 15;

  if (viewing) {
    return (
      <div className="min-h-screen bg-black text-white max-w-md mx-auto flex flex-col">
        <div className="sticky top-0 bg-black/70 backdrop-blur p-4 z-40 flex items-center justify-between">
          <button onClick={() => setViewing(null)} className="text-white"><ChevronLeft size={24} /></button>
          <div className="text-sm font-bold">{new Date(viewing.date).toLocaleDateString("fr-FR", { weekday: "long", day: "numeric", month: "long", year: "numeric" })}</div>
          <button onClick={() => deletePhoto(viewing.date)} className="text-red-500"><Trash2 size={20} /></button>
        </div>
        <div className="flex-1 flex items-center justify-center p-4">
          <img src={viewing.image} alt="" className="max-w-full max-h-[80vh] rounded-lg" />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-stone-950 text-white pb-20 max-w-md mx-auto">
      <div className="sticky top-0 bg-stone-950/95 backdrop-blur border-b border-stone-800 p-4 z-40">
        <div className="flex items-center justify-between">
          <button onClick={onCancel} className="text-stone-400 text-sm">Fermer</button>
          <div className="text-xs font-bold uppercase tracking-widest">Photos</div>
          <div className="w-10"></div>
        </div>
      </div>
      <div className="px-5 py-6">
        <div className="text-[10px] text-amber-500 font-black uppercase tracking-[0.4em] mb-1">Progression visuelle</div>
        <h1 className="text-3xl font-black mb-2">Photos</h1>
        <p className="text-stone-400 text-sm mb-6">{photos.length} photos · Une toutes les 2 semaines, même pose, même lumière.</p>
        {overdue && (
          <div className="mb-4 p-3 bg-amber-950/40 border border-amber-800 rounded-lg flex gap-2 text-xs">
            <AlertCircle size={14} className="text-amber-500 shrink-0 mt-0.5" />
            <div className="text-amber-200/80">
              {lastPhoto ? `${daysSinceLast} jours depuis ta dernière photo. Il est temps.` : "Ajoute une première photo pour démarrer le suivi."}
            </div>
          </div>
        )}
        <input ref={fileInput} type="file" accept="image/*" onChange={handleUpload} className="hidden" />
        <button onClick={() => fileInput.current?.click()} className="w-full py-4 bg-amber-500 text-black rounded-xl font-black flex items-center justify-center gap-2 mb-6">
          <Camera size={20} /> Ajouter une photo
        </button>
        {photos.length === 0 ? (
          <div className="text-center text-stone-500 py-12">
            <Camera size={40} className="mx-auto text-stone-700 mb-3" />
            <div>Aucune photo pour le moment.</div>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-3">
            {photos.map(p => (
              <button key={p.date} onClick={() => setViewing(p)} className="aspect-[3/4] bg-stone-900 rounded-lg overflow-hidden relative border border-stone-800">
                <img src={p.image} alt="" className="w-full h-full object-cover" />
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/90 to-transparent p-2">
                  <div className="text-[10px] font-bold">{new Date(p.date).toLocaleDateString("fr-FR", { day: "numeric", month: "short" })}</div>
                </div>
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

// ═══════════════════════════════════════════════════════════════
// SÉANCE EN COURS (avec readiness + modulation + alerte stagnation)
// ═══════════════════════════════════════════════════════════════
// ═══════════════════════════════════════════════════════════════
// ÉCHAUFFEMENT (avant séance)
// ═══════════════════════════════════════════════════════════════
const WarmupScreen = ({ warmupType, sessionName, onDone, onSkip }) => {
  const protocol = WARMUP_PROTOCOLS[warmupType] || WARMUP_PROTOCOLS.full;
  const [step, setStep] = useState(0);
  const [remaining, setRemaining] = useState(protocol.steps[0].duration);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    if (!running || remaining <= 0) return;
    const t = setInterval(() => setRemaining(r => r - 1), 1000);
    return () => clearInterval(t);
  }, [running, remaining]);

  useEffect(() => {
    if (remaining === 0 && running) {
      setRunning(false);
      if (navigator.vibrate) navigator.vibrate([200, 100, 200]);
    }
  }, [remaining, running]);

  const currentStep = protocol.steps[step];
  const mins = Math.floor(Math.abs(remaining) / 60);
  const secs = Math.abs(remaining) % 60;
  const totalDur = protocol.steps.reduce((a, s) => a + s.duration, 0);
  const elapsed = protocol.steps.slice(0, step).reduce((a, s) => a + s.duration, 0) + (currentStep.duration - remaining);
  const globalPct = Math.min(100, (elapsed / totalDur) * 100);

  const nextStep = () => {
    if (step < protocol.steps.length - 1) {
      setStep(step + 1);
      setRemaining(protocol.steps[step + 1].duration);
      setRunning(false);
    } else {
      onDone();
    }
  };

  return (
    <div className="min-h-screen bg-stone-950 text-white pb-24 max-w-md mx-auto">
      <div className="sticky top-0 bg-stone-950/95 backdrop-blur border-b border-stone-800 p-4 z-40">
        <div className="flex items-center justify-between">
          <button onClick={onSkip} className="text-stone-400 text-sm">Passer</button>
          <div className="text-center">
            <div className="text-[10px] text-amber-500 font-bold uppercase tracking-[0.3em]">Échauffement</div>
            <div className="text-xs font-bold text-stone-400">{protocol.label}</div>
          </div>
          <div className="w-10"></div>
        </div>
        <div className="mt-2 h-1 bg-stone-800 rounded overflow-hidden">
          <div className="h-full bg-amber-500 transition-all duration-1000" style={{ width: `${globalPct}%` }} />
        </div>
        <div className="text-[10px] text-stone-500 font-mono mt-1 text-center">Étape {step + 1} / {protocol.steps.length}</div>
      </div>

      <div className="px-5 py-6">
        <div className="text-[10px] text-stone-500 uppercase tracking-widest font-bold">Avant : {sessionName}</div>
        <h1 className="text-3xl font-black mb-1 leading-tight">{currentStep.label}</h1>
        <p className="text-stone-400 text-sm mb-6">{currentStep.desc}</p>

        <div className="bg-gradient-to-br from-amber-950/40 to-stone-900 rounded-2xl p-8 border-2 border-amber-500/30 text-center mb-6">
          <div className={`text-6xl font-mono font-black tabular-nums mb-3 ${remaining < 0 ? "text-red-500" : remaining <= 10 && running ? "text-orange-500" : "text-amber-500"}`}>
            {remaining < 0 ? "+" : ""}{String(mins).padStart(2, "0")}:{String(secs).padStart(2, "0")}
          </div>
          <button
            onClick={() => setRunning(!running)}
            className={`px-6 py-2 rounded-full font-black text-sm ${running ? "bg-stone-800 text-white" : "bg-amber-500 text-black"}`}
          >
            {running ? "Pause" : remaining === currentStep.duration ? "Démarrer" : "Reprendre"}
          </button>
        </div>

        <div className="space-y-2">
          {protocol.steps.map((s, i) => (
            <div key={i} className={`p-3 rounded-xl border flex items-center gap-3 ${
              i === step ? "bg-amber-950/30 border-amber-700" : i < step ? "bg-green-950/20 border-green-800/40" : "bg-stone-900 border-stone-800"
            }`}>
              <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold shrink-0 ${
                i < step ? "bg-green-600 text-white" : i === step ? "bg-amber-500 text-black" : "bg-stone-800 text-stone-500"
              }`}>
                {i < step ? <Check size={12} /> : i + 1}
              </div>
              <div className="flex-1 min-w-0">
                <div className="font-bold text-xs truncate">{s.label}</div>
                <div className="text-[10px] text-stone-500">{s.duration}s</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="fixed bottom-0 left-0 right-0 bg-stone-950/95 backdrop-blur border-t border-stone-800 p-4">
        <div className="max-w-md mx-auto flex gap-2">
          {step > 0 && (
            <button onClick={() => { setStep(step - 1); setRemaining(protocol.steps[step - 1].duration); setRunning(false); }} className="flex-1 py-3 bg-stone-800 rounded-xl font-bold text-sm">Précédent</button>
          )}
          <button onClick={nextStep} className="flex-[2] py-3 bg-amber-500 text-black rounded-xl font-black">
            {step < protocol.steps.length - 1 ? "Étape suivante" : "Commencer la séance"}
          </button>
        </div>
      </div>
    </div>
  );
};

// ═══════════════════════════════════════════════════════════════
// CHOIX DU SPLIT
// ═══════════════════════════════════════════════════════════════
const SplitChooserScreen = ({ activeSplit, onChoose, onCancel }) => (
  <div className="min-h-screen bg-stone-950 text-white pb-20 max-w-md mx-auto">
    <div className="sticky top-0 bg-stone-950/95 backdrop-blur border-b border-stone-800 p-4 z-40">
      <div className="flex items-center justify-between">
        <button onClick={onCancel} className="text-stone-400 text-sm">Fermer</button>
        <div className="text-xs font-bold uppercase tracking-widest">Mon split</div>
        <div className="w-10"></div>
      </div>
    </div>
    <div className="px-5 py-6">
      <div className="text-[10px] text-amber-500 font-black uppercase tracking-[0.4em] mb-1">Programme</div>
      <h1 className="text-3xl font-black mb-2">Choisir un split</h1>
      <p className="text-stone-400 text-sm mb-6">Ton historique reste global — tu peux changer sans rien perdre.</p>
      <div className="space-y-3">
        {Object.entries(SPLITS).map(([key, split]) => {
          const isActive = key === activeSplit;
          return (
            <button key={key} onClick={() => onChoose(key)}
              className={`w-full rounded-2xl p-5 text-left border-2 transition-all active:scale-[0.98] ${
                isActive ? "bg-gradient-to-br from-amber-500 to-amber-600 text-black border-amber-400" : "bg-stone-900 border-stone-800"
              }`}>
              <div className="flex items-center justify-between mb-1">
                <div className="font-black text-lg">{split.label}</div>
                {isActive && <div className="text-[10px] font-black bg-black/20 px-2 py-0.5 rounded uppercase tracking-widest">Actif</div>}
              </div>
              <div className={`text-xs ${isActive ? "opacity-80" : "text-stone-500"} mb-3`}>{split.description}</div>
              <div className="flex flex-wrap gap-1.5">
                {Object.values(split.sessions).map((s, i) => (
                  <div key={i} className={`text-[10px] font-bold px-2 py-1 rounded ${isActive ? "bg-black/20" : "bg-stone-800 text-stone-400"}`}>
                    {s.icon} {s.name.split(" — ")[0]}
                  </div>
                ))}
              </div>
            </button>
          );
        })}
      </div>
      <div className="mt-6 p-3 bg-amber-950/20 border border-amber-900/40 rounded-xl text-xs text-amber-200/80 leading-relaxed">
        <div className="font-bold text-amber-400 mb-1">Conseil</div>
        <span className="font-bold">PPL</span> : polyvalent, 3j/sem. <span className="font-bold">Upper/Lower</span> : fréquence élevée, chaque muscle 2× par semaine.
        <span className="font-bold"> Full Body</span> : idéal quand tu n'as que 3 créneaux et que tu veux toucher chaque muscle à chaque fois.
      </div>
    </div>
  </div>
);

// ═══════════════════════════════════════════════════════════════
// CARDIO LOG (après séance)
// ═══════════════════════════════════════════════════════════════
const CardioLogScreen = ({ onSave, onSkip }) => {
  const [didCardio, setDidCardio] = useState(null);
  const [duration, setDuration] = useState(15);
  const [cardioType, setCardioType] = useState("velo");
  const [rpe, setRpe] = useState(6);

  const cardioTypes = [
    { id: "velo", label: "Vélo", emoji: "🚴" },
    { id: "tapis", label: "Tapis", emoji: "🏃" },
    { id: "rameur", label: "Rameur", emoji: "🚣" },
    { id: "ellipt", label: "Elliptique", emoji: "⚡" },
    { id: "stepper", label: "Stepper", emoji: "🪜" },
    { id: "autre", label: "Autre", emoji: "💨" },
  ];

  const submit = () => {
    if (didCardio === false) { onSkip(); return; }
    onSave({ type: cardioType, duration, rpe });
  };

  return (
    <div className="min-h-screen bg-stone-950 text-white pb-32 max-w-md mx-auto">
      <div className="sticky top-0 bg-stone-950/95 backdrop-blur border-b border-stone-800 p-4 z-40">
        <div className="flex items-center justify-between">
          <button onClick={onSkip} className="text-stone-400 text-sm">Passer</button>
          <div className="text-xs font-bold uppercase tracking-widest">Après séance</div>
          <div className="w-12"></div>
        </div>
      </div>

      <div className="px-5 py-6">
        <div className="text-[10px] text-amber-500 font-black uppercase tracking-[0.4em] mb-1">Cardio</div>
        <h1 className="text-3xl font-black mb-1">Tu as fait du cardio ?</h1>
        <p className="text-stone-400 text-sm mb-6">Optionnel. Pour suivre ton volume total d'activité.</p>

        <div className="grid grid-cols-2 gap-3 mb-6">
          <button onClick={() => setDidCardio(true)}
            className={`rounded-2xl p-5 text-left border-2 transition-all ${
              didCardio === true ? "bg-gradient-to-br from-amber-500 to-amber-600 text-black border-amber-400" : "bg-stone-900 border-stone-800"
            }`}>
            <div className="text-3xl mb-2">✓</div>
            <div className="font-black">Oui</div>
          </button>
          <button onClick={() => setDidCardio(false)}
            className={`rounded-2xl p-5 text-left border-2 transition-all ${
              didCardio === false ? "bg-stone-700 border-stone-600" : "bg-stone-900 border-stone-800"
            }`}>
            <div className="text-3xl mb-2">✗</div>
            <div className="font-black">Non</div>
          </button>
        </div>

        {didCardio === true && (
          <div className="space-y-4">
            <div className="bg-stone-900 rounded-xl p-4 border border-stone-800">
              <div className="text-[10px] text-stone-500 uppercase tracking-widest font-bold mb-3">Type</div>
              <div className="grid grid-cols-3 gap-2">
                {cardioTypes.map(t => (
                  <button key={t.id} onClick={() => setCardioType(t.id)}
                    className={`rounded-lg p-2 text-center ${cardioType === t.id ? "bg-amber-500 text-black" : "bg-stone-800 text-stone-400"}`}>
                    <div className="text-xl">{t.emoji}</div>
                    <div className="text-[10px] font-bold">{t.label}</div>
                  </button>
                ))}
              </div>
            </div>

            <div className="bg-stone-900 rounded-xl p-4 border border-stone-800">
              <div className="flex items-center justify-between mb-3">
                <div className="text-[10px] text-stone-500 uppercase tracking-widest font-bold">Durée</div>
                <div className="font-mono font-black text-2xl text-amber-500">{duration}<span className="text-stone-600 text-sm"> min</span></div>
              </div>
              <input type="range" min="5" max="90" step="5" value={duration} onChange={e => setDuration(parseInt(e.target.value))}
                className="w-full h-2 rounded-lg appearance-none cursor-pointer"
                style={{ background: `linear-gradient(to right, rgb(245 158 11) 0%, rgb(245 158 11) ${(duration - 5) / 85 * 100}%, rgb(41 37 36) ${(duration - 5) / 85 * 100}%, rgb(41 37 36) 100%)` }} />
              <div className="flex justify-between text-[10px] text-stone-500 mt-1"><span>5 min</span><span>90 min</span></div>
            </div>

            <div className="bg-stone-900 rounded-xl p-4 border border-stone-800">
              <div className="text-[10px] text-stone-500 uppercase tracking-widest font-bold mb-3">Intensité (RPE)</div>
              <RpeSelector value={rpe} onChange={setRpe} />
              <div className="text-[10px] text-stone-500 mt-2">
                {rpe <= 5 ? "Récupération active — conversation facile" :
                 rpe <= 7 ? "Modéré — essoufflé mais tenable" :
                 "Intense — difficile de parler"}
              </div>
            </div>
          </div>
        )}
      </div>

      <div className="fixed bottom-0 left-0 right-0 bg-stone-950/95 backdrop-blur border-t border-stone-800 p-4">
        <div className="max-w-md mx-auto">
          <button onClick={submit} disabled={didCardio === null} className="w-full py-4 bg-amber-500 text-black rounded-xl font-black disabled:opacity-30">
            {didCardio === false ? "Terminer la séance" : didCardio === true ? "Enregistrer et terminer" : "Sélectionne une option"}
          </button>
        </div>
      </div>
    </div>
  );
};

const WorkoutScreen = ({ sessionType, program, history, baselines, readiness, onFinish, onCancel }) => {
  const template = program[sessionType];
  const calibration = isCalibrationWeek(history);
  const readinessScore = avgReadiness(readiness);
  const lowReadiness = readinessScore !== null && readinessScore < 5.5;

  const [exercises, setExercises] = useState(() =>
    template.exercises.map(ex => {
      const meta = getExMeta(ex.id);
      let lastLoad = getLastLoad(history, ex.id, baselines);
      const progress = shouldProgressLoad(history, ex.id, ex.repsMax, ex.rpeTarget);
      const stagnating = detectStagnation(history, ex.id);
      let suggestedLoad = lastLoad ? (progress ? lastLoad + getProgressionIncrement(meta.type) : lastLoad) : null;
      // Modulation readiness : -10% sur les compounds si score bas
      if (lowReadiness && suggestedLoad && meta.type.startsWith("compound")) {
        suggestedLoad = Math.round((suggestedLoad * 0.9) / 2.5) * 2.5;
      }
      return {
        ...ex, meta, suggestedLoad,
        isCalibration: !lastLoad,
        progressed: progress,
        stagnating,
        readinessAdjusted: lowReadiness && lastLoad && meta.type.startsWith("compound"),
        sets: Array.from({ length: ex.sets }, () => ({ load: suggestedLoad || 0, reps: 0, rpe: 0, done: false })),
      };
    })
  );

  const [showTimer, setShowTimer] = useState(null);
  const [sessionNotes, setSessionNotes] = useState("");

  const updateSet = (exIdx, setIdx, field, value) => {
    setExercises(prev => {
      const next = [...prev];
      next[exIdx] = { ...next[exIdx], sets: [...next[exIdx].sets] };
      next[exIdx].sets[setIdx] = { ...next[exIdx].sets[setIdx], [field]: value };
      return next;
    });
  };

  const validateSet = (exIdx, setIdx) => {
    const ex = exercises[exIdx];
    const set = ex.sets[setIdx];
    if (!set.reps || !set.rpe) { alert("Renseigne les reps et le RPE"); return; }
    if (set.load <= 0) { alert("La charge doit être supérieure à 0"); return; }
    if (set.reps > 50) { alert("Au-delà de 50 reps ? Vérifie la saisie"); return; }
    // Incohérence RPE/reps : RPE 10 avec plus de 15 reps, c'est louche
    if (set.rpe >= 9 && set.reps > 20) {
      if (!confirm(`RPE ${set.rpe} avec ${set.reps} reps — c'est inhabituel. Valider quand même ?`)) return;
    }
    updateSet(exIdx, setIdx, "done", true);
    setShowTimer({ seconds: ex.rest, key: Date.now() });
  };

  const [showCardioLog, setShowCardioLog] = useState(false);
  const [pendingSession, setPendingSession] = useState(null);

  const finish = () => {
    const validExercises = exercises
      .map(ex => ({ id: ex.id, name: ex.meta.name, sets: ex.sets.filter(s => s.done) }))
      .filter(ex => ex.sets.length > 0);
    if (validExercises.length === 0 && !confirm("Aucune série validée. Sortir quand même ?")) return;
    const session = {
      date: new Date().toISOString(), type: sessionType, name: template.name,
      exercises: validExercises, notes: sessionNotes, readiness,
      isCalibration: calibration, isDeload: false,
    };
    setPendingSession(session);
    setShowCardioLog(true);
  };

  const finalizeWith = (cardio) => {
    onFinish({ ...pendingSession, cardio });
  };

  const completedSets = exercises.reduce((acc, ex) => acc + ex.sets.filter(s => s.done).length, 0);
  const totalSets = exercises.reduce((acc, ex) => acc + ex.sets.length, 0);
  const stagnatingExos = exercises.filter(e => e.stagnating);

  if (showCardioLog) {
    return <CardioLogScreen onSave={(cardio) => finalizeWith(cardio)} onSkip={() => finalizeWith(null)} />;
  }

  return (
    <div className="min-h-screen bg-stone-950 text-white pb-32 max-w-md mx-auto">
      <div className="sticky top-0 bg-stone-950/95 backdrop-blur border-b border-stone-800 p-4 z-40">
        <div className="flex items-center justify-between">
          <button onClick={onCancel} className="text-stone-400 text-sm">Annuler</button>
          <div className="text-center">
            <div className="text-[10px] text-amber-500 font-bold uppercase tracking-[0.3em]">En cours</div>
            <div className="text-sm font-bold">{template.name}</div>
          </div>
          <button onClick={finish} className="text-amber-500 text-sm font-bold">Finir</button>
        </div>
        <div className="mt-2 h-1 bg-stone-800 rounded overflow-hidden">
          <div className="h-full bg-amber-500 transition-all" style={{ width: `${(completedSets / totalSets) * 100}%` }} />
        </div>
        <div className="text-[10px] text-stone-500 font-mono mt-1 text-center">{completedSets} / {totalSets} séries</div>
      </div>

      {lowReadiness && (
        <div className="mx-4 mt-4 p-3 bg-red-950/40 border border-red-800 rounded-lg flex gap-2 text-xs">
          <AlertCircle size={16} className="text-red-400 shrink-0 mt-0.5" />
          <div>
            <div className="font-bold text-red-300">Forme basse détectée ({readinessScore}/10)</div>
            <div className="text-red-200/80">Charges des compounds réduites de 10%. Écoute ton corps.</div>
          </div>
        </div>
      )}
      {calibration && !lowReadiness && (
        <div className="mx-4 mt-4 p-3 bg-amber-950/40 border border-amber-800 rounded-lg flex gap-2 text-xs">
          <AlertCircle size={16} className="text-amber-500 shrink-0 mt-0.5" />
          <div>
            <div className="font-bold text-amber-400">Semaine de calibration</div>
            <div className="text-amber-200/80">Ajuste les charges selon ton ressenti.</div>
          </div>
        </div>
      )}
      {stagnatingExos.length > 0 && (
        <div className="mx-4 mt-4 p-3 bg-orange-950/40 border border-orange-800 rounded-lg flex gap-2 text-xs">
          <TrendingUp size={16} className="text-orange-400 shrink-0 mt-0.5 rotate-90" />
          <div>
            <div className="font-bold text-orange-300">Stagnation détectée</div>
            <div className="text-orange-200/80">{stagnatingExos.map(e => e.meta.name).join(", ")} : 3 séances sans progression. Pousse une technique (tempo, pause, drop set) ou change l'exo.</div>
          </div>
        </div>
      )}

      <div className="p-4 space-y-4">
        {exercises.map((ex, exIdx) => (
          <div key={exIdx} className="bg-stone-900 rounded-xl overflow-hidden border border-stone-800">
            <div className="p-4 border-b border-stone-800">
              <div className="flex items-start justify-between mb-2 gap-2">
                <div className="flex-1 min-w-0">
                  <div className="text-[10px] text-stone-500 font-bold uppercase tracking-widest">{ex.meta.category}</div>
                  <h3 className="font-bold text-lg leading-tight">{ex.meta.name}</h3>
                </div>
                <div className="flex flex-col gap-1 items-end shrink-0">
                  {ex.progressed && <div className="flex items-center gap-1 px-2 py-0.5 bg-green-950 border border-green-800 rounded text-[10px] font-bold text-green-400"><TrendingUp size={10} />+{getProgressionIncrement(ex.meta.type)}kg</div>}
                  {ex.stagnating && <div className="px-2 py-0.5 bg-orange-950 border border-orange-800 rounded text-[10px] font-bold text-orange-400">STAGNE</div>}
                  {ex.readinessAdjusted && <div className="px-2 py-0.5 bg-red-950 border border-red-800 rounded text-[10px] font-bold text-red-400">-10%</div>}
                  {ex.isCalibration && <div className="px-2 py-0.5 bg-amber-950 border border-amber-800 rounded text-[10px] font-bold text-amber-400">CALIB</div>}
                </div>
              </div>
              <div className="flex gap-4 text-xs font-mono text-stone-400">
                <div>{ex.sets.length} × {ex.repsMin}-{ex.repsMax}</div>
                <div>RPE {ex.rpeTarget}</div>
                <div>{ex.rest}s</div>
              </div>
            </div>
            <div className="divide-y divide-stone-800">
              {ex.sets.map((set, setIdx) => (
                <div key={setIdx} className={`p-3 ${set.done ? "bg-green-950/20" : ""}`}>
                  <div className="flex items-center gap-2 mb-2">
                    <div className="text-stone-500 font-mono text-sm w-8 shrink-0">#{setIdx + 1}</div>
                    <div className="flex-1 grid grid-cols-2 gap-2 min-w-0">
                      <div>
                        <div className="text-[9px] text-stone-500 uppercase tracking-widest mb-1">Charge (kg)</div>
                        <NumInput value={set.load} onChange={v => updateSet(exIdx, setIdx, "load", v)} disabled={set.done} kind="load" />
                      </div>
                      <div>
                        <div className="text-[9px] text-stone-500 uppercase tracking-widest mb-1">Reps</div>
                        <NumInput value={set.reps} onChange={v => updateSet(exIdx, setIdx, "reps", v)} step={1} disabled={set.done} kind="reps" />
                      </div>
                    </div>
                  </div>
                  <div className="ml-10">
                    <div className="text-[9px] text-stone-500 uppercase tracking-widest mb-1">RPE</div>
                    <RpeSelector value={set.rpe} onChange={v => updateSet(exIdx, setIdx, "rpe", v)} disabled={set.done} />
                  </div>
                  {!set.done ? (
                    <button onClick={() => validateSet(exIdx, setIdx)} className="w-full mt-3 py-2 bg-amber-500 text-black font-bold rounded text-sm flex items-center justify-center gap-2">
                      <Check size={16} /> Valider série
                    </button>
                  ) : (
                    <div className="mt-3 text-center text-green-400 text-xs font-bold flex items-center justify-center gap-1">
                      <Check size={14} /> Validée
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        ))}
        <div className="bg-stone-900 rounded-xl p-4 border border-stone-800">
          <div className="text-[10px] text-stone-500 font-bold uppercase tracking-widest mb-2">Notes</div>
          <textarea value={sessionNotes} onChange={e => setSessionNotes(e.target.value)} placeholder="Ressenti, énergie..." className="w-full bg-stone-800 text-white p-2 rounded text-sm h-20 resize-none" />
        </div>
      </div>
      {showTimer && <RestTimer key={showTimer.key} seconds={showTimer.seconds} onDone={() => setShowTimer(null)} />}
    </div>
  );
};

// ═══════════════════════════════════════════════════════════════
// HOME (avec widgets corps + photos + shortcut)
// ═══════════════════════════════════════════════════════════════
const HomeScreen = ({ program, rotation, history, baselines, bodyData, photos, activeSplitLabel, userName, onStartWorkout, onNavigate, onOpenBody, onOpenPhotos }) => {
  const nextType = getNextSessionType(history, rotation || Object.keys(program));
  const template = program[nextType];
  if (!template) return null; // safety
  const deloadNeeded = shouldDeload(history);
  const lastSession = [...history].reverse().find(s => !s.isTest);
  const sessionsThisWeek = history.filter(s => {
    if (s.isTest) return false;
    const weekAgo = new Date(); weekAgo.setDate(weekAgo.getDate() - 7);
    return new Date(s.date) >= weekAgo;
  }).length;

  const today = todayKey();
  const todayBody = bodyData.find(e => e.date === today);
  const lastBody = [...bodyData].sort((a, b) => new Date(b.date) - new Date(a.date))[0];
  const bodyDelta = (() => {
    if (!lastBody || !lastBody.weight) return null;
    const sorted = [...bodyData].filter(e => e.weight).sort((a, b) => new Date(b.date) - new Date(a.date));
    const weekAgo = sorted.find(e => daysBetween(e.date, lastBody.date) >= 6);
    return weekAgo ? +(lastBody.weight - weekAgo.weight).toFixed(1) : null;
  })();

  const lastPhoto = photos[0];
  const daysSincePhoto = lastPhoto ? daysBetween(lastPhoto.date, new Date().toISOString()) : null;
  const photoOverdue = daysSincePhoto === null || daysSincePhoto >= 15;

  return (
    <div className="min-h-screen bg-stone-950 text-white pb-20">
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-amber-900/20 via-stone-950 to-red-950/20"></div>
        <div className="absolute inset-0" style={{ backgroundImage: "radial-gradient(circle at 20% 50%, rgba(245, 158, 11, 0.15) 0%, transparent 50%)" }}></div>
        <div className="relative px-5 pt-12 pb-8 flex items-start justify-between">
          <div>
            <div className="text-[10px] text-amber-500 font-black uppercase tracking-[0.4em] mb-1">Coach{userName ? ` · ${userName}` : ""}{activeSplitLabel ? ` · ${activeSplitLabel}` : ""}</div>
            <h1 className="text-4xl font-black tracking-tight leading-none">Prêt à<br /><span className="text-amber-500">soulever.</span></h1>
          </div>
          <button onClick={() => onNavigate("settings")} className="mt-2 text-stone-400"><Settings size={20} /></button>
        </div>
      </div>

      <div className="px-5 -mt-4 relative z-10">
        <div className="grid grid-cols-3 gap-2">
          <div className="bg-stone-900 rounded-xl p-3 border border-stone-800">
            <div className="text-[9px] text-stone-500 uppercase tracking-widest">Semaine</div>
            <div className="text-2xl font-black font-mono mt-1">{sessionsThisWeek}<span className="text-stone-600 text-sm">/3</span></div>
          </div>
          <div className="bg-stone-900 rounded-xl p-3 border border-stone-800">
            <div className="text-[9px] text-stone-500 uppercase tracking-widest">Total</div>
            <div className="text-2xl font-black font-mono mt-1">{history.filter(s => !s.isTest).length}</div>
          </div>
          <div className="bg-stone-900 rounded-xl p-3 border border-stone-800">
            <div className="text-[9px] text-stone-500 uppercase tracking-widest">Streak</div>
            <div className="text-2xl font-black font-mono mt-1 flex items-center gap-1">
              {sessionsThisWeek > 0 && <Flame size={18} className="text-orange-500" />}{sessionsThisWeek}
            </div>
          </div>
        </div>
      </div>

      {/* Bloc corps quick-access */}
      <div className="px-5 mt-4">
        <button onClick={onOpenBody} className={`w-full rounded-2xl p-4 text-left border ${todayBody ? "bg-stone-900 border-stone-800" : "bg-gradient-to-br from-amber-950/40 to-stone-900 border-amber-700/40"}`}>
          <div className="flex items-center gap-3">
            <div className={`w-10 h-10 rounded-full flex items-center justify-center ${todayBody ? "bg-stone-800" : "bg-amber-500"}`}>
              <Scale size={18} className={todayBody ? "text-amber-500" : "text-black"} />
            </div>
            <div className="flex-1 min-w-0">
              {todayBody ? (
                <>
                  <div className="font-bold text-sm">Poids du jour enregistré</div>
                  <div className="text-xs text-stone-500">
                    {todayBody.weight && `${todayBody.weight} kg`}
                    {todayBody.weight && todayBody.waist && " · "}
                    {todayBody.waist && `${todayBody.waist} cm`}
                    {bodyDelta !== null && <span className={`ml-2 font-bold ${bodyDelta > 0 ? "text-green-400" : bodyDelta < 0 ? "text-red-400" : ""}`}>{bodyDelta > 0 ? "+" : ""}{bodyDelta} kg / sem</span>}
                  </div>
                </>
              ) : (
                <>
                  <div className="font-bold text-sm text-amber-300">Peser du jour à noter</div>
                  <div className="text-xs text-amber-200/70">30 secondes. Essentiel pour la prise de masse.</div>
                </>
              )}
            </div>
            <ChevronRight size={16} className="text-stone-600" />
          </div>
        </button>
      </div>

      {deloadNeeded && (
        <div className="mx-5 mt-4 p-4 bg-gradient-to-br from-red-950 to-stone-900 border border-red-800 rounded-xl">
          <div className="flex gap-3">
            <AlertCircle className="text-red-400 shrink-0" size={20} />
            <div>
              <div className="font-bold text-red-300">Deload recommandé</div>
              <div className="text-xs text-red-200/70 mt-1">4 semaines sans deload. –30% volume, RPE 6-7.</div>
            </div>
          </div>
        </div>
      )}

      <div className="px-5 mt-6">
        <div className="text-[10px] text-stone-500 font-bold uppercase tracking-[0.3em] mb-3">Prochaine séance</div>
        <button onClick={() => onStartWorkout(nextType)} className="w-full bg-gradient-to-br from-amber-500 to-amber-600 text-black rounded-2xl p-6 text-left shadow-xl shadow-amber-500/20 active:scale-[0.98]">
          <div className="flex items-center justify-between mb-2">
            <div className="text-4xl">{template.icon}</div>
            <Play size={24} fill="currentColor" />
          </div>
          <div className="text-2xl font-black leading-tight">{template.name}</div>
          <div className="text-xs font-bold opacity-70 mt-1">{template.exercises.length} exercices · ~60 min</div>
        </button>
      </div>

      <div className="px-5 mt-6">
        <div className="flex items-center justify-between mb-3">
          <div className="text-[10px] text-stone-500 font-bold uppercase tracking-[0.3em]">Au programme</div>
          <button onClick={() => onNavigate("settings")} className="text-[10px] text-amber-500 font-bold uppercase tracking-widest flex items-center gap-1"><Edit3 size={10} /> Modifier</button>
        </div>
        <div className="bg-stone-900 rounded-xl overflow-hidden border border-stone-800">
          {template.exercises.map((ex, i) => {
            const meta = getExMeta(ex.id);
            const last = getLastLoad(history, ex.id, baselines);
            const progress = shouldProgressLoad(history, ex.id, ex.repsMax, ex.rpeTarget);
            const stagnating = detectStagnation(history, ex.id);
            const suggested = last ? (progress ? last + getProgressionIncrement(meta.type) : last) : null;
            return (
              <div key={i} className={`p-3 flex items-center gap-3 ${i !== 0 ? "border-t border-stone-800" : ""}`}>
                <div className="w-7 h-7 rounded-full bg-stone-800 flex items-center justify-center text-xs font-mono font-bold text-stone-500 shrink-0">{i + 1}</div>
                <div className="flex-1 min-w-0">
                  <div className="font-bold text-sm truncate">{meta.name}</div>
                  <div className="text-[11px] text-stone-500 font-mono">{ex.sets}×{ex.repsMin}-{ex.repsMax} · RPE {ex.rpeTarget}</div>
                </div>
                <div className="text-right shrink-0">
                  {suggested ? (
                    <>
                      <div className="font-mono font-bold text-sm">{suggested}kg</div>
                      {progress && <div className="text-[10px] text-green-400 font-bold">+{getProgressionIncrement(meta.type)}</div>}
                      {stagnating && <div className="text-[10px] text-orange-400 font-bold">STAGNE</div>}
                    </>
                  ) : (
                    <div className="text-[10px] text-amber-500 font-bold">CALIB</div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Bloc photos */}
      <div className="px-5 mt-6">
        <button onClick={onOpenPhotos} className={`w-full rounded-2xl p-4 text-left border flex items-center gap-3 ${photoOverdue ? "bg-amber-950/20 border-amber-900/40" : "bg-stone-900 border-stone-800"}`}>
          <div className="w-10 h-10 rounded-full bg-stone-800 flex items-center justify-center">
            <Camera size={18} className="text-amber-500" />
          </div>
          <div className="flex-1 min-w-0">
            <div className="font-bold text-sm">{photos.length > 0 ? `${photos.length} photo${photos.length > 1 ? "s" : ""} de progression` : "Photos de progression"}</div>
            <div className="text-xs text-stone-500">
              {daysSincePhoto === null ? "Démarre ton suivi visuel" : photoOverdue ? `${daysSincePhoto}j depuis la dernière — temps d'en prendre une` : `Dernière il y a ${daysSincePhoto}j`}
            </div>
          </div>
          <ChevronRight size={16} className="text-stone-600" />
        </button>
      </div>

      {lastSession && (
        <div className="px-5 mt-6">
          <div className="text-[10px] text-stone-500 font-bold uppercase tracking-[0.3em] mb-3">Dernière séance</div>
          <button onClick={() => onNavigate("history")} className="w-full bg-stone-900 rounded-xl p-4 border border-stone-800 text-left">
            <div className="flex items-center justify-between">
              <div>
                <div className="font-bold">{lastSession.name}</div>
                <div className="text-xs text-stone-500 mt-0.5">{new Date(lastSession.date).toLocaleDateString("fr-FR", { weekday: "long", day: "numeric", month: "short" })}</div>
              </div>
              <div className="text-right">
                <div className="font-mono text-sm font-bold text-amber-500">{(calcVolume(lastSession) / 1000).toFixed(1)}t</div>
                <div className="text-[10px] text-stone-500">volume</div>
              </div>
            </div>
          </button>
        </div>
      )}
    </div>
  );
};

// ═══════════════════════════════════════════════════════════════
// HISTORIQUE
// ═══════════════════════════════════════════════════════════════
const HistoryScreen = ({ history, onDelete }) => {
  const [expanded, setExpanded] = useState(null);
  if (history.length === 0) {
    return (
      <div className="min-h-screen bg-stone-950 text-white p-5 flex items-center justify-center">
        <div className="text-center">
          <Dumbbell size={40} className="mx-auto text-stone-700 mb-3" />
          <div className="text-stone-500">Aucune séance enregistrée.</div>
        </div>
      </div>
    );
  }
  const sorted = [...history].sort((a, b) => new Date(b.date) - new Date(a.date));
  return (
    <div className="min-h-screen bg-stone-950 text-white pb-20">
      <div className="px-5 pt-12 pb-6">
        <div className="text-[10px] text-amber-500 font-black uppercase tracking-[0.4em] mb-1">Journal</div>
        <h1 className="text-4xl font-black tracking-tight">Historique</h1>
        <div className="text-stone-500 text-sm mt-1">{history.length} séances enregistrées</div>
      </div>
      <div className="px-5 space-y-3">
        {sorted.map(session => {
          const isOpen = expanded === session.date;
          const vol = calcVolume(session);
          const rScore = session.readiness ? avgReadiness(session.readiness) : null;
          return (
            <div key={session.date} className="bg-stone-900 rounded-xl border border-stone-800 overflow-hidden">
              <button onClick={() => setExpanded(isOpen ? null : session.date)} className="w-full p-4 text-left flex items-center gap-3">
                <div className="text-2xl">{session.isTest ? "🎯" : "💪"}</div>
                <div className="flex-1 min-w-0">
                  <div className="font-bold text-sm truncate">{session.name}</div>
                  <div className="text-xs text-stone-500">
                    {new Date(session.date).toLocaleDateString("fr-FR", { weekday: "short", day: "numeric", month: "short" })}
                    {session.isTest && <span className="ml-2 text-amber-500">· TEST</span>}
                    {!session.isTest && session.isCalibration && <span className="ml-2 text-amber-500">· CALIB</span>}
                    {session.isDeload && <span className="ml-2 text-blue-400">· DELOAD</span>}
                    {rScore !== null && <span className="ml-2 text-stone-400">· forme {rScore}/10</span>}
                  </div>
                </div>
                <div className="text-right shrink-0">
                  <div className="font-mono font-bold text-sm text-amber-500">{(vol / 1000).toFixed(1)}t</div>
                  <div className="text-[10px] text-stone-500">{session.exercises.length} exos</div>
                </div>
                <ChevronRight size={18} className={`text-stone-600 transition-transform ${isOpen ? "rotate-90" : ""}`} />
              </button>
              {isOpen && (
                <div className="border-t border-stone-800 bg-stone-950/50">
                  {session.readiness && (
                    <div className="p-3 border-b border-stone-800/50 flex items-center gap-4 text-[11px]">
                      <div className="flex items-center gap-1"><Moon size={12} className="text-stone-500" /><span className="font-mono font-bold">{session.readiness.sleep}</span></div>
                      <div className="flex items-center gap-1"><Battery size={12} className="text-stone-500" /><span className="font-mono font-bold">{session.readiness.energy}</span></div>
                      <div className="flex items-center gap-1"><Activity size={12} className="text-stone-500" /><span className="font-mono font-bold">{session.readiness.soreness}</span></div>
                      <div className="flex items-center gap-1"><Flame size={12} className="text-stone-500" /><span className="font-mono font-bold">{session.readiness.motivation}</span></div>
                    </div>
                  )}
                  {session.exercises.map((ex, idx) => (
                    <div key={idx} className="p-4 border-b border-stone-800/50 last:border-0">
                      <div className="font-bold text-sm mb-2">{ex.name}</div>
                      <div className="space-y-1">
                        {ex.sets.map((set, i) => (
                          <div key={i} className="flex items-center gap-2 text-xs font-mono">
                            <span className="text-stone-500 w-6">#{i + 1}</span>
                            <span className="text-white font-bold">{set.load}kg</span>
                            <span className="text-stone-600">×</span>
                            <span className="text-white font-bold">{set.reps}</span>
                            <span className={`ml-auto px-2 py-0.5 rounded text-[10px] font-bold ${
                              set.rpe >= 9 ? "bg-red-950 text-red-400" : set.rpe >= 8 ? "bg-orange-950 text-orange-400" : "bg-amber-950 text-amber-400"
                            }`}>RPE {set.rpe}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                  {session.cardio && (
                    <div className="p-4 border-b border-stone-800/50 bg-stone-950/30">
                      <div className="flex items-center gap-2 text-xs">
                        <Flame size={14} className="text-orange-500" />
                        <span className="font-bold text-orange-400">Cardio</span>
                        <span className="text-stone-400">{session.cardio.type}</span>
                        <span className="text-stone-500">·</span>
                        <span className="font-mono font-bold">{session.cardio.duration} min</span>
                        <span className="ml-auto px-2 py-0.5 rounded text-[10px] font-bold bg-orange-950 text-orange-400">RPE {session.cardio.rpe}</span>
                      </div>
                    </div>
                  )}
                  {session.notes && <div className="p-4 text-xs text-stone-400 italic border-b border-stone-800/50">"{session.notes}"</div>}
                  <div className="p-3">
                    <button onClick={() => { if (confirm("Supprimer ?")) onDelete(session.date); }} className="text-xs text-red-500 font-bold">Supprimer</button>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

// ═══════════════════════════════════════════════════════════════
// PROGRESSION (volume + 1RM + volume muscles + corps)
// ═══════════════════════════════════════════════════════════════
const ProgressScreen = ({ history, program, bodyData }) => {
  const [tab, setTab] = useState("strength"); // strength, muscles, body

  const allExerciseIds = [...new Set(Object.values(program).flatMap(s => s.exercises.map(e => e.id)))];
  const [selectedExId, setSelectedExId] = useState(allExerciseIds[0] || "bench_bar");

  const exerciseData = history.filter(s => !s.isTest && s.exercises.some(e => e.id === selectedExId))
    .sort((a, b) => new Date(a.date) - new Date(b.date))
    .map(s => {
      const ex = s.exercises.find(e => e.id === selectedExId);
      return { date: new Date(s.date).toLocaleDateString("fr-FR", { day: "2-digit", month: "2-digit" }),
        charge: Math.max(...ex.sets.map(set => set.load)) };
    });

  const oneRMData = getBest1RMHistory(history, selectedExId);
  const pr = exerciseData.length > 0 ? Math.max(...exerciseData.map(d => d.charge)) : 0;
  const pr1rm = oneRMData.length > 0 ? Math.max(...oneRMData.map(d => d.value)) : 0;

  const muscleVolume7 = calcMuscleVolume(history, 7);
  const totalEffectiveSets = Object.values(muscleVolume7).reduce((a, b) => a + b, 0);

  const bodyChartData = [...bodyData].filter(e => e.weight).sort((a, b) => new Date(a.date) - new Date(b.date))
    .slice(-30).map(e => ({
      date: new Date(e.date).toLocaleDateString("fr-FR", { day: "2-digit", month: "2-digit" }),
      poids: e.weight, taille: e.waist || null,
    }));

  return (
    <div className="min-h-screen bg-stone-950 text-white pb-20">
      <div className="px-5 pt-12 pb-6">
        <div className="text-[10px] text-amber-500 font-black uppercase tracking-[0.4em] mb-1">Progression</div>
        <h1 className="text-4xl font-black tracking-tight">Analyse</h1>
      </div>
      <div className="px-5 mb-5">
        <div className="flex gap-1 bg-stone-900 p-1 rounded-xl border border-stone-800">
          <button onClick={() => setTab("strength")} className={`flex-1 py-2 rounded-lg text-xs font-bold ${tab === "strength" ? "bg-amber-500 text-black" : "text-stone-400"}`}>Force</button>
          <button onClick={() => setTab("muscles")} className={`flex-1 py-2 rounded-lg text-xs font-bold ${tab === "muscles" ? "bg-amber-500 text-black" : "text-stone-400"}`}>Volume muscles</button>
          <button onClick={() => setTab("body")} className={`flex-1 py-2 rounded-lg text-xs font-bold ${tab === "body" ? "bg-amber-500 text-black" : "text-stone-400"}`}>Corps</button>
        </div>
      </div>

      {tab === "strength" && (
        <>
          <div className="px-5 mb-3">
            <select value={selectedExId} onChange={e => setSelectedExId(e.target.value)} className="w-full bg-stone-900 border border-stone-800 rounded-xl p-3 text-sm font-bold">
              {allExerciseIds.map(id => <option key={id} value={id}>{getExMeta(id).name}</option>)}
            </select>
          </div>
          {pr > 0 && (
            <div className="px-5 mb-3 grid grid-cols-2 gap-2">
              <div className="bg-gradient-to-br from-amber-950 to-stone-900 border border-amber-900/50 rounded-xl p-3">
                <div className="flex items-center gap-1.5 mb-1"><Trophy size={12} className="text-amber-500" /><div className="text-[9px] text-amber-500 font-bold uppercase tracking-widest">PR charge</div></div>
                <div className="text-2xl font-black font-mono">{pr} kg</div>
              </div>
              <div className="bg-gradient-to-br from-amber-950 to-stone-900 border border-amber-900/50 rounded-xl p-3">
                <div className="flex items-center gap-1.5 mb-1"><Zap size={12} className="text-amber-500" /><div className="text-[9px] text-amber-500 font-bold uppercase tracking-widest">1RM estimé</div></div>
                <div className="text-2xl font-black font-mono">{pr1rm} kg</div>
              </div>
            </div>
          )}
          <div className="px-5">
            <div className="text-[10px] text-stone-500 font-bold uppercase tracking-[0.3em] mb-2">Charge max par séance</div>
            <div className="bg-stone-900 rounded-xl p-3 border border-stone-800 mb-4">
              {exerciseData.length > 0 ? (
                <ResponsiveContainer width="100%" height={180}>
                  <LineChart data={exerciseData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#292524" />
                    <XAxis dataKey="date" stroke="#78716c" style={{ fontSize: 10 }} />
                    <YAxis stroke="#78716c" style={{ fontSize: 10 }} />
                    <Tooltip contentStyle={{ background: "#1c1917", border: "1px solid #44403c", borderRadius: 8, fontSize: 12 }} />
                    <Line type="monotone" dataKey="charge" stroke="#f59e0b" strokeWidth={3} dot={{ fill: "#f59e0b", r: 4 }} />
                  </LineChart>
                </ResponsiveContainer>
              ) : <div className="text-center text-stone-500 py-8 text-sm">Pas encore de données.</div>}
            </div>
            <div className="text-[10px] text-stone-500 font-bold uppercase tracking-[0.3em] mb-2">1RM estimé (Epley)</div>
            <div className="bg-stone-900 rounded-xl p-3 border border-stone-800">
              {oneRMData.length > 0 ? (
                <ResponsiveContainer width="100%" height={180}>
                  <LineChart data={oneRMData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#292524" />
                    <XAxis dataKey="date" stroke="#78716c" style={{ fontSize: 10 }} />
                    <YAxis stroke="#78716c" style={{ fontSize: 10 }} />
                    <Tooltip contentStyle={{ background: "#1c1917", border: "1px solid #44403c", borderRadius: 8, fontSize: 12 }} />
                    <Line type="monotone" dataKey="value" stroke="#ef4444" strokeWidth={3} dot={{ fill: "#ef4444", r: 4 }} />
                  </LineChart>
                </ResponsiveContainer>
              ) : <div className="text-center text-stone-500 py-8 text-sm">Pas encore de données.</div>}
            </div>
          </div>
        </>
      )}

      {tab === "muscles" && (
        <div className="px-5 space-y-3">
          <div className="bg-stone-900 rounded-xl p-4 border border-stone-800">
            <div className="text-[10px] text-stone-500 font-bold uppercase tracking-widest mb-1">7 derniers jours</div>
            <div className="text-xs text-stone-400">Séries effectives par groupe musculaire (pondérées selon l'exo). Cible hypertrophie : 10-20 séries/semaine.</div>
          </div>
          {totalEffectiveSets === 0 ? (
            <div className="text-center text-stone-500 py-12">
              <Target size={40} className="mx-auto text-stone-700 mb-3" />
              <div className="text-sm">Pas de données cette semaine.</div>
            </div>
          ) : (
            <div className="space-y-2">
              {MUSCLE_GROUPS.map(g => {
                const vol = muscleVolume7[g.id] || 0;
                const [min, max] = g.target;
                const status = vol < min ? "low" : vol > max ? "high" : "ok";
                const pct = Math.min(100, (vol / max) * 100);
                const color = status === "low" ? "bg-red-500" : status === "high" ? "bg-orange-500" : "bg-green-500";
                return (
                  <div key={g.id} className="bg-stone-900 rounded-xl p-3 border border-stone-800">
                    <div className="flex items-center justify-between mb-2">
                      <div className="font-bold text-sm">{g.label}</div>
                      <div className="flex items-center gap-2">
                        <div className="font-mono font-bold text-sm">{vol}</div>
                        <div className="text-[10px] text-stone-500">/ {min}-{max}</div>
                        {status === "low" && <div className="px-1.5 py-0.5 bg-red-950 border border-red-800 rounded text-[9px] font-bold text-red-400">LOW</div>}
                        {status === "ok" && <div className="px-1.5 py-0.5 bg-green-950 border border-green-800 rounded text-[9px] font-bold text-green-400">OK</div>}
                        {status === "high" && <div className="px-1.5 py-0.5 bg-orange-950 border border-orange-800 rounded text-[9px] font-bold text-orange-400">HIGH</div>}
                      </div>
                    </div>
                    <div className="h-1.5 bg-stone-800 rounded overflow-hidden">
                      <div className={`h-full ${color} transition-all`} style={{ width: `${pct}%` }} />
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {tab === "body" && (
        <div className="px-5">
          {bodyChartData.length === 0 ? (
            <div className="text-center text-stone-500 py-12">
              <Scale size={40} className="mx-auto text-stone-700 mb-3" />
              <div className="text-sm">Pas encore de mesures.</div>
            </div>
          ) : (
            <>
              <div className="text-[10px] text-stone-500 font-bold uppercase tracking-[0.3em] mb-2">Poids de corps (30j)</div>
              <div className="bg-stone-900 rounded-xl p-3 border border-stone-800 mb-4">
                <ResponsiveContainer width="100%" height={200}>
                  <LineChart data={bodyChartData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#292524" />
                    <XAxis dataKey="date" stroke="#78716c" style={{ fontSize: 10 }} />
                    <YAxis stroke="#78716c" style={{ fontSize: 10 }} domain={['dataMin - 1', 'dataMax + 1']} />
                    <Tooltip contentStyle={{ background: "#1c1917", border: "1px solid #44403c", borderRadius: 8, fontSize: 12 }} />
                    <Line type="monotone" dataKey="poids" stroke="#f59e0b" strokeWidth={3} dot={{ fill: "#f59e0b", r: 3 }} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
              {bodyChartData.some(d => d.taille) && (
                <>
                  <div className="text-[10px] text-stone-500 font-bold uppercase tracking-[0.3em] mb-2">Tour de taille (cm)</div>
                  <div className="bg-stone-900 rounded-xl p-3 border border-stone-800">
                    <ResponsiveContainer width="100%" height={160}>
                      <LineChart data={bodyChartData.filter(d => d.taille)}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#292524" />
                        <XAxis dataKey="date" stroke="#78716c" style={{ fontSize: 10 }} />
                        <YAxis stroke="#78716c" style={{ fontSize: 10 }} domain={['dataMin - 1', 'dataMax + 1']} />
                        <Tooltip contentStyle={{ background: "#1c1917", border: "1px solid #44403c", borderRadius: 8, fontSize: 12 }} />
                        <Line type="monotone" dataKey="taille" stroke="#ef4444" strokeWidth={3} dot={{ fill: "#ef4444", r: 3 }} />
                      </LineChart>
                    </ResponsiveContainer>
                  </div>
                </>
              )}
            </>
          )}
        </div>
      )}
    </div>
  );
};

// ═══════════════════════════════════════════════════════════════
// PARAMÈTRES + BASELINES
// ═══════════════════════════════════════════════════════════════
// ═══════════════════════════════════════════════════════════════
// DATA : EXPORT / IMPORT / BACKUP
// ═══════════════════════════════════════════════════════════════
const DataScreen = ({ history, profile, bodyData, photos, onImport, onCancel }) => {
  const fileInput = useRef(null);
  const [lastBackup, setLastBackup] = useState(null);
  const [backupData, setBackupData] = useState(null);

  useEffect(() => {
    loadJSON(KEY_LAST_BACKUP).then(setLastBackup);
    loadJSON(KEY_BACKUP).then(setBackupData);
  }, []);

  const doExport = (includePhotos) => {
    const data = buildExport({ history, profile, bodyData, photos: includePhotos ? photos : [] });
    const date = new Date().toISOString().split("T")[0];
    downloadJSON(data, `bertrand-coach-${date}${includePhotos ? "-full" : ""}.json`);
  };

  const handleImport = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    try {
      const text = await file.text();
      const data = JSON.parse(text);
      const err = validateImport(data);
      if (err) { alert("Import impossible : " + err); return; }
      const hasExisting = history.length > 0 || bodyData.length > 0;
      const msg = hasExisting
        ? `Importer ce fichier écrasera tes données actuelles :\n\n• ${history.length} séances\n• ${bodyData.length} mesures\n• ${photos.length} photos\n\nRemplacer par :\n• ${data.history?.length || 0} séances\n• ${data.bodyData?.length || 0} mesures\n• ${data.photos?.length || 0} photos\n\nConfirmer ?`
        : `Importer ${data.history?.length || 0} séances, ${data.bodyData?.length || 0} mesures, ${data.photos?.length || 0} photos ?`;
      if (!confirm(msg)) return;
      await onImport(data);
      alert("Import réussi.");
    } catch (err) {
      alert("Erreur de lecture : " + err.message);
    }
    e.target.value = "";
  };

  const restoreBackup = async () => {
    if (!backupData) return;
    if (!confirm("Restaurer le backup du " + new Date(lastBackup).toLocaleDateString("fr-FR") + " ?\n\nTes données actuelles seront écrasées (sauf photos).")) return;
    // Garder les photos actuelles car le backup n'en contient pas
    await onImport({ ...backupData, photos });
    alert("Backup restauré.");
  };

  const historySizeKB = Math.round(new Blob([JSON.stringify(history)]).size / 1024);
  const photosSizeKB = Math.round(new Blob([JSON.stringify(photos)]).size / 1024);
  const bodySizeKB = Math.round(new Blob([JSON.stringify(bodyData)]).size / 1024);

  return (
    <div className="min-h-screen bg-stone-950 text-white pb-20 max-w-md mx-auto">
      <div className="sticky top-0 bg-stone-950/95 backdrop-blur border-b border-stone-800 p-4 z-40">
        <div className="flex items-center justify-between">
          <button onClick={onCancel} className="text-stone-400 text-sm">Fermer</button>
          <div className="text-xs font-bold uppercase tracking-widest">Mes données</div>
          <div className="w-10"></div>
        </div>
      </div>

      <div className="px-5 py-6">
        <div className="text-[10px] text-amber-500 font-black uppercase tracking-[0.4em] mb-1">Sauvegarde</div>
        <h1 className="text-3xl font-black mb-6">Mes données</h1>

        {/* Volume stocké */}
        <div className="bg-stone-900 rounded-xl p-4 border border-stone-800 mb-4">
          <div className="text-[10px] text-stone-500 uppercase tracking-widest font-bold mb-3">Stockage</div>
          <div className="grid grid-cols-3 gap-2 text-center">
            <div><div className="text-xs text-stone-500">Séances</div><div className="font-mono font-bold">{historySizeKB} KB</div></div>
            <div><div className="text-xs text-stone-500">Photos</div><div className="font-mono font-bold">{photosSizeKB} KB</div></div>
            <div><div className="text-xs text-stone-500">Corps</div><div className="font-mono font-bold">{bodySizeKB} KB</div></div>
          </div>
          {photosSizeKB > 3500 && (
            <div className="mt-3 p-2 bg-orange-950/40 border border-orange-800 rounded text-[11px] text-orange-300">
              <AlertCircle size={12} className="inline mr-1" /> Les photos saturent bientôt (limite ~5 MB). Exporte et supprime les anciennes.
            </div>
          )}
        </div>

        {/* Export */}
        <div className="bg-stone-900 rounded-xl border border-stone-800 overflow-hidden mb-4">
          <div className="p-4 border-b border-stone-800">
            <div className="text-[10px] text-amber-500 uppercase tracking-widest font-bold mb-1">Export JSON</div>
            <div className="text-xs text-stone-400">Télécharge tes données en un fichier. Garde-le au chaud.</div>
          </div>
          <button onClick={() => doExport(false)} className="w-full p-4 text-left flex items-center gap-3 border-t border-stone-800/50">
            <div className="w-9 h-9 rounded-full bg-amber-500 flex items-center justify-center shrink-0">
              <ChevronRight size={18} className="text-black -rotate-90" />
            </div>
            <div className="flex-1">
              <div className="font-bold text-sm">Export sans photos</div>
              <div className="text-xs text-stone-500">Léger — idéal pour backup régulier</div>
            </div>
          </button>
          <button onClick={() => doExport(true)} className="w-full p-4 text-left flex items-center gap-3 border-t border-stone-800">
            <div className="w-9 h-9 rounded-full bg-stone-800 flex items-center justify-center shrink-0">
              <ChevronRight size={18} className="text-amber-500 -rotate-90" />
            </div>
            <div className="flex-1">
              <div className="font-bold text-sm">Export complet</div>
              <div className="text-xs text-stone-500">Avec photos — plus lourd</div>
            </div>
          </button>
        </div>

        {/* Import */}
        <div className="bg-stone-900 rounded-xl border border-stone-800 overflow-hidden mb-4">
          <div className="p-4 border-b border-stone-800">
            <div className="text-[10px] text-amber-500 uppercase tracking-widest font-bold mb-1">Import</div>
            <div className="text-xs text-stone-400">Restaurer depuis un fichier exporté.</div>
          </div>
          <input ref={fileInput} type="file" accept=".json,application/json" onChange={handleImport} className="hidden" />
          <button onClick={() => fileInput.current?.click()} className="w-full p-4 text-left flex items-center gap-3 border-t border-stone-800/50">
            <div className="w-9 h-9 rounded-full bg-stone-800 flex items-center justify-center shrink-0">
              <ChevronRight size={18} className="text-amber-500 rotate-90" />
            </div>
            <div className="flex-1">
              <div className="font-bold text-sm">Importer un fichier JSON</div>
              <div className="text-xs text-stone-500">Écrase les données actuelles</div>
            </div>
          </button>
        </div>

        {/* Backup auto */}
        <div className="bg-stone-900 rounded-xl border border-stone-800 overflow-hidden">
          <div className="p-4 border-b border-stone-800">
            <div className="text-[10px] text-amber-500 uppercase tracking-widest font-bold mb-1">Backup automatique</div>
            <div className="text-xs text-stone-400">L'app sauvegarde auto tes données chaque semaine (sans photos).</div>
          </div>
          {lastBackup ? (
            <>
              <div className="p-4 text-xs text-stone-300 border-t border-stone-800/50">
                Dernier backup : <span className="font-bold text-white">{new Date(lastBackup).toLocaleDateString("fr-FR", { weekday: "long", day: "numeric", month: "short" })}</span>
                <div className="text-stone-500 mt-0.5">Il y a {Math.floor((Date.now() - lastBackup) / 86400000)} jour{Math.floor((Date.now() - lastBackup) / 86400000) > 1 ? "s" : ""}</div>
              </div>
              <button onClick={restoreBackup} disabled={!backupData} className="w-full p-4 text-left flex items-center gap-3 border-t border-stone-800 disabled:opacity-40">
                <Trophy size={16} className="text-amber-500" />
                <div className="flex-1">
                  <div className="font-bold text-sm">Restaurer le backup</div>
                  <div className="text-xs text-stone-500">Revenir à la sauvegarde du {new Date(lastBackup).toLocaleDateString("fr-FR", { day: "numeric", month: "short" })}</div>
                </div>
              </button>
            </>
          ) : (
            <div className="p-4 text-xs text-stone-500 border-t border-stone-800/50">Aucun backup encore créé. Le premier arrivera automatiquement au prochain lancement.</div>
          )}
        </div>

        <div className="mt-6 p-3 bg-amber-950/20 border border-amber-900/40 rounded-xl text-xs text-amber-200/80 leading-relaxed">
          <div className="font-bold text-amber-400 mb-1">Important</div>
          Tes données vivent dans le navigateur. Si tu vides le cache ou changes de device, elles sont perdues.
          <span className="font-bold"> Exporte un JSON une fois par mois</span> et garde-le dans ton cloud.
        </div>
      </div>
    </div>
  );
};

const SettingsScreen = ({ program, activeSplitKey, baselines, userName, onSaveName, onEditSession, onEditBaselines, onRunTest, onOpenPhotos, onOpenBody, onOpenData, onOpenSplit, onResetAll, profilesList, activeProfileId, onSwitchProfile, onCreateTestProfile, onDeleteTestProfile }) => {
  const [nameDraft, setNameDraft] = useState(userName || "");
  const nameChanged = nameDraft.trim() !== (userName || "").trim();
  const [addingProfile, setAddingProfile] = useState(false);
  const [newProfileName, setNewProfileName] = useState("");
  return (
  <div className="min-h-screen bg-stone-950 text-white pb-20">
    <div className="px-5 pt-12 pb-6">
      <div className="text-[10px] text-amber-500 font-black uppercase tracking-[0.4em] mb-1">Configuration</div>
      <h1 className="text-4xl font-black tracking-tight">Paramètres</h1>
    </div>
    <div className="px-5 space-y-6">
      <div>
        <div className="text-[10px] text-stone-500 font-bold uppercase tracking-[0.3em] mb-3">Profils</div>
        <div className="bg-stone-900 rounded-xl border border-stone-800 overflow-hidden">
          {profilesList.map((p, i) => {
            const isActive = p.id === activeProfileId;
            const isDefault = p.id === DEFAULT_PROFILE_ID;
            return (
              <div key={p.id} className={`w-full p-4 flex items-center gap-3 ${i !== 0 ? "border-t border-stone-800" : ""}`}>
                <div className={`w-9 h-9 rounded-full flex items-center justify-center shrink-0 ${isActive ? "bg-amber-500" : "bg-stone-800"}`}>
                  {isDefault ? <Trophy size={16} className={isActive ? "text-black" : "text-stone-500"} /> : <Zap size={16} className={isActive ? "text-black" : "text-stone-500"} />}
                </div>
                <button onClick={() => !isActive && onSwitchProfile(p.id)} className="flex-1 min-w-0 text-left" disabled={isActive}>
                  <div className="font-bold text-sm truncate">{p.name}</div>
                  <div className="text-[10px] text-stone-500">{isDefault ? "Profil réel" : "Profil test"}{isActive ? " · actif" : ""}</div>
                </button>
                {isActive && <div className="px-2 py-0.5 bg-amber-500 text-black rounded text-[9px] font-black uppercase tracking-wider shrink-0">Actif</div>}
                {!isDefault && !isActive && (
                  <button onClick={() => { if (confirm(`Supprimer le profil "${p.name}" et toutes ses données ?`)) onDeleteTestProfile(p.id); }} className="text-red-500 p-1 shrink-0"><Trash2 size={16} /></button>
                )}
              </div>
            );
          })}
        </div>
        {addingProfile ? (
          <div className="mt-3 bg-stone-900 rounded-xl p-4 border border-stone-800">
            <input
              type="text" value={newProfileName} onChange={e => setNewProfileName(e.target.value)}
              placeholder="Nom du profil test" maxLength={30} autoFocus
              className="w-full bg-stone-800 border border-stone-700 rounded-lg p-3 font-bold text-white placeholder-stone-600 focus:border-amber-500 focus:outline-none mb-3"
            />
            <div className="flex gap-2">
              <button onClick={() => { setAddingProfile(false); setNewProfileName(""); }} className="flex-1 py-2 bg-stone-800 rounded-lg font-bold text-sm">Annuler</button>
              <button onClick={() => onCreateTestProfile(newProfileName)} className="flex-1 py-2 bg-amber-500 text-black rounded-lg font-bold text-sm">Créer</button>
            </div>
          </div>
        ) : (
          <button onClick={() => setAddingProfile(true)} className="w-full mt-3 py-3 border-2 border-dashed border-stone-700 rounded-xl text-stone-400 font-bold text-sm flex items-center justify-center gap-2">
            <Plus size={16} /> Nouveau profil test
          </button>
        )}
        <p className="text-[11px] text-stone-500 mt-2">Un profil test a ses propres séances, charges et historique — utile pour découvrir l'app sans toucher tes vraies données.</p>
      </div>
      <div>
        <div className="text-[10px] text-stone-500 font-bold uppercase tracking-[0.3em] mb-3">Mon profil</div>
        <div className="bg-stone-900 rounded-xl p-4 border border-stone-800">
          <div className="text-[10px] text-stone-500 uppercase tracking-widest font-bold mb-2">Prénom</div>
          <input
            type="text"
            value={nameDraft}
            onChange={e => setNameDraft(e.target.value)}
            placeholder="Laisser vide pour anonyme"
            maxLength={30}
            className="w-full bg-stone-800 border border-stone-700 rounded-lg p-3 font-bold text-white placeholder-stone-600 focus:border-amber-500 focus:outline-none"
          />
          {nameChanged && (
            <button onClick={() => onSaveName(nameDraft)} className="mt-3 w-full py-2 bg-amber-500 text-black rounded-lg font-bold text-sm">
              Enregistrer
            </button>
          )}
        </div>
      </div>
      <div>
        <div className="text-[10px] text-stone-500 font-bold uppercase tracking-[0.3em] mb-3">Programme</div>
        <div className="bg-stone-900 rounded-xl border border-stone-800 overflow-hidden mb-3">
          <button onClick={onOpenSplit} className="w-full p-4 text-left flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-amber-500 flex items-center justify-center shrink-0">
              <Dumbbell size={16} className="text-black" />
            </div>
            <div className="flex-1 min-w-0">
              <div className="font-bold text-sm">Mon split</div>
              <div className="text-xs text-amber-400 font-bold">{SPLITS[activeSplitKey]?.label || "—"}</div>
            </div>
            <ChevronRight size={16} className="text-stone-600" />
          </button>
        </div>
        <div className="text-[10px] text-stone-500 font-bold uppercase tracking-[0.3em] mb-3">Séances</div>
        <div className="bg-stone-900 rounded-xl border border-stone-800 overflow-hidden">
          {Object.entries(program).map(([key, s], i) => (
            <button key={key} onClick={() => onEditSession(key)} className={`w-full p-4 text-left flex items-center gap-3 ${i !== 0 ? "border-t border-stone-800" : ""}`}>
              <div className="text-2xl">{s.icon}</div>
              <div className="flex-1 min-w-0">
                <div className="font-bold text-sm truncate">{s.name}</div>
                <div className="text-xs text-stone-500">{s.exercises.length} exercices</div>
              </div>
              <Edit3 size={16} className="text-stone-600" />
            </button>
          ))}
        </div>
      </div>
      <div>
        <div className="text-[10px] text-stone-500 font-bold uppercase tracking-[0.3em] mb-3">Suivi</div>
        <div className="bg-stone-900 rounded-xl border border-stone-800 overflow-hidden">
          <button onClick={onOpenBody} className="w-full p-4 text-left flex items-center gap-3">
            <Scale size={16} className="text-amber-500" />
            <div className="flex-1"><div className="font-bold text-sm">Poids & tour de taille</div></div>
            <ChevronRight size={16} className="text-stone-600" />
          </button>
          <button onClick={onOpenPhotos} className="w-full p-4 text-left flex items-center gap-3 border-t border-stone-800">
            <Camera size={16} className="text-amber-500" />
            <div className="flex-1"><div className="font-bold text-sm">Photos de progression</div></div>
            <ChevronRight size={16} className="text-stone-600" />
          </button>
        </div>
      </div>
      <div>
        <div className="text-[10px] text-stone-500 font-bold uppercase tracking-[0.3em] mb-3">Calibration</div>
        <div className="bg-stone-900 rounded-xl border border-stone-800 overflow-hidden">
          <button onClick={onEditBaselines} className="w-full p-4 text-left flex items-center gap-3">
            <Edit3 size={16} className="text-amber-500" />
            <div className="flex-1">
              <div className="font-bold text-sm">Modifier mes charges</div>
              <div className="text-xs text-stone-500">{Object.keys(baselines).filter(k => baselines[k] > 0).length} exos renseignés</div>
            </div>
            <ChevronRight size={16} className="text-stone-600" />
          </button>
          <button onClick={onRunTest} className="w-full p-4 text-left flex items-center gap-3 border-t border-stone-800">
            <Zap size={16} className="text-amber-500" />
            <div className="flex-1">
              <div className="font-bold text-sm">Refaire une séance test</div>
              <div className="text-xs text-stone-500">Recalibrer les 5 exos clés</div>
            </div>
            <ChevronRight size={16} className="text-stone-600" />
          </button>
        </div>
      </div>
      <div>
        <div className="text-[10px] text-stone-500 font-bold uppercase tracking-[0.3em] mb-3">Sauvegarde</div>
        <div className="bg-stone-900 rounded-xl border border-stone-800 overflow-hidden">
          <button onClick={onOpenData} className="w-full p-4 text-left flex items-center gap-3">
            <ChevronRight size={16} className="text-amber-500 -rotate-90" />
            <div className="flex-1">
              <div className="font-bold text-sm">Export / Import / Backup</div>
              <div className="text-xs text-stone-500">Protège tes données</div>
            </div>
            <ChevronRight size={16} className="text-stone-600" />
          </button>
        </div>
      </div>
      <div>
        <div className="text-[10px] text-stone-500 font-bold uppercase tracking-[0.3em] mb-3">Zone dangereuse</div>
        <button onClick={() => { if (confirm("Effacer tout l'historique et recommencer ?")) onResetAll(); }} className="w-full bg-red-950/30 border border-red-900 rounded-xl p-4 text-left flex items-center gap-3">
          <Trash2 size={16} className="text-red-500" />
          <div className="flex-1">
            <div className="font-bold text-sm text-red-400">Tout réinitialiser</div>
            <div className="text-xs text-red-900">Efface tout</div>
          </div>
        </button>
      </div>
    </div>
  </div>
  );
};

const BaselinesEditor = ({ baselines, onSave, onCancel }) => {
  const [local, setLocal] = useState({ ...baselines });
  return (
    <div className="min-h-screen bg-stone-950 text-white pb-32 max-w-md mx-auto">
      <div className="sticky top-0 bg-stone-950/95 backdrop-blur border-b border-stone-800 p-4 z-40">
        <div className="flex items-center justify-between">
          <button onClick={onCancel} className="text-stone-400 text-sm">Annuler</button>
          <div className="text-xs font-bold uppercase tracking-widest">Mes charges</div>
          <button onClick={() => onSave(local)} className="text-amber-500 text-sm font-bold">OK</button>
        </div>
      </div>
      <div className="px-5 py-6">
        <p className="text-stone-400 text-sm mb-6">Charges de travail servant de référence.</p>
        <div className="space-y-3">
          {EXERCISE_LIBRARY.map(lift => (
            <div key={lift.id} className="bg-stone-900 rounded-xl p-3 border border-stone-800 flex items-center gap-3">
              <div className="flex-1 min-w-0">
                <div className="font-bold text-sm truncate">{lift.name}</div>
                <div className="flex items-center gap-2 mt-0.5">
                  <div className="text-[10px] text-stone-500">{lift.category}</div>
                  <div className="px-1.5 py-0.5 bg-stone-800 rounded text-[9px] font-bold text-stone-400 uppercase tracking-wider">{EQUIPMENT_LABELS[lift.equipment] || lift.equipment}</div>
                </div>
              </div>
              <div className="w-28 shrink-0"><NumInput value={local[lift.id]} onChange={v => setLocal({ ...local, [lift.id]: v })} kind="load" /></div>
              <div className="text-xs text-stone-500 font-mono">kg</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

// ═══════════════════════════════════════════════════════════════
// NAV
// ═══════════════════════════════════════════════════════════════
const BottomNav = ({ active, onNavigate }) => {
  const tabs = [
    { id: "home", label: "Séance", icon: Dumbbell },
    { id: "progress", label: "Progrès", icon: TrendingUp },
    { id: "history", label: "Journal", icon: Calendar },
    { id: "settings", label: "Réglages", icon: Settings },
  ];
  return (
    <div className="fixed bottom-0 left-0 right-0 bg-stone-950/95 backdrop-blur border-t border-stone-800 z-40">
      <div className="max-w-md mx-auto grid grid-cols-4">
        {tabs.map(({ id, label, icon: Icon }) => (
          <button key={id} onClick={() => onNavigate(id)} className={`py-3 flex flex-col items-center gap-1 ${active === id ? "text-amber-500" : "text-stone-500"}`}>
            <Icon size={20} strokeWidth={active === id ? 2.5 : 2} />
            <span className="text-[10px] font-bold uppercase tracking-wider">{label}</span>
          </button>
        ))}
      </div>
    </div>
  );
};

// ═══════════════════════════════════════════════════════════════
// APP ROOT
// ═══════════════════════════════════════════════════════════════
export default function App() {
  const [screen, setScreen] = useState("home");
  const [pendingWorkout, setPendingWorkout] = useState(null); // type en attente du score readiness
  const [workingOut, setWorkingOut] = useState(null); // { type, readiness }
  const [editingSession, setEditingSession] = useState(null);
  const [editingBaselines, setEditingBaselines] = useState(false);
  const [runningTest, setRunningTest] = useState(false);
  const [openBody, setOpenBody] = useState(false);
  const [openPhotos, setOpenPhotos] = useState(false);
  const [openData, setOpenData] = useState(false);
  const [openSplit, setOpenSplit] = useState(false);

  const [history, setHistory] = useState([]);
  const [profile, setProfile] = useState(null);
  const [bodyData, setBodyData] = useState([]);
  const [photos, setPhotos] = useState([]);
  const [loaded, setLoaded] = useState(false);
  const [profilesList, setProfilesList] = useState(() => getProfilesList());

  useEffect(() => {
    Promise.all([
      loadJSON(KEY_HISTORY, []),
      loadJSON(KEY_PROFILE),
      loadJSON(KEY_BODY, []),
      loadJSON(KEY_PHOTOS, []),
    ]).then(async ([h, p, b, ph]) => {
      const migrated = migrateProfile(p);
      // Si migration a modifié le profil, persister
      if (p && migrated !== p && JSON.stringify(p) !== JSON.stringify(migrated)) {
        await saveJSON(KEY_PROFILE, migrated);
      }
      setHistory(h); setProfile(migrated); setBodyData(b); setPhotos(ph); setLoaded(true);
      // Déclenche un backup auto si plus d'une semaine + au moins quelques données
      if (h.length >= 3 || b.length >= 3) {
        autoBackup({ history: h, profile: migrated, bodyData: b, photos: ph }).catch(() => {});
      }
    });
  }, []);

  const handleImport = async (data) => {
    const h = data.history || [];
    const p = data.profile || null;
    const b = data.bodyData || [];
    const ph = data.photos || [];
    setHistory(h); setProfile(p); setBodyData(b); setPhotos(ph);
    await saveJSON(KEY_HISTORY, h);
    await saveJSON(KEY_PROFILE, p);
    await saveJSON(KEY_BODY, b);
    await saveJSON(KEY_PHOTOS, ph);
    setOpenData(false);
  };

  const handleOnboardingComplete = async ({ baselines, mode, name }) => {
    // Le profil contient : l'ensemble des splits (personnalisables), le split actif, et les baselines
    const programs = {};
    Object.keys(SPLITS).forEach(splitKey => { programs[splitKey] = SPLITS[splitKey].sessions; });
    const newProfile = {
      name: (name || "").trim(),
      baselines: baselines || {},
      programs,
      activeSplit: DEFAULT_SPLIT,
      onboardingDone: true,
    };
    setProfile(newProfile); await saveJSON(KEY_PROFILE, newProfile);
    if (mode === "test") setRunningTest(true);
  };

  const handleSaveName = async (newName) => {
    const newProfile = { ...profile, name: (newName || "").trim() };
    setProfile(newProfile); await saveJSON(KEY_PROFILE, newProfile);
  };

  const handleTestComplete = async (newBaselines) => {
    const newProfile = { ...profile, baselines: { ...(profile?.baselines || {}), ...newBaselines } };
    setProfile(newProfile); await saveJSON(KEY_PROFILE, newProfile);
    const testSession = {
      date: new Date().toISOString(), type: "test", name: "Séance test de calibration",
      exercises: Object.entries(newBaselines).map(([id, load]) => ({
        id, name: getExMeta(id).name, sets: [{ load, reps: 1, rpe: 9, done: true }],
      })),
      notes: "Séance test AMRAP", isTest: true, isCalibration: true, isDeload: false,
    };
    const newHistory = [...history, testSession];
    setHistory(newHistory); await saveJSON(KEY_HISTORY, newHistory);
    setRunningTest(false);
  };

  const handleFinishWorkout = async (session) => {
    const newHistory = [...history, session];
    setHistory(newHistory); await saveJSON(KEY_HISTORY, newHistory);
    setWorkingOut(null); setScreen("history");
  };

  const handleDelete = async (date) => {
    const newHistory = history.filter(s => s.date !== date);
    setHistory(newHistory); await saveJSON(KEY_HISTORY, newHistory);
  };

  const handleSaveSession = async (key, updated) => {
    const { splitKey, sessions } = getActiveProgram(profile);
    const newPrograms = { ...profile.programs, [splitKey]: { ...sessions, [key]: { ...sessions[key], ...updated } } };
    const newProfile = { ...profile, programs: newPrograms };
    setProfile(newProfile); await saveJSON(KEY_PROFILE, newProfile);
    setEditingSession(null);
  };

  const handleSwitchSplit = async (splitKey) => {
    const newProfile = { ...profile, activeSplit: splitKey };
    setProfile(newProfile); await saveJSON(KEY_PROFILE, newProfile);
  };

  const handleSaveBaselines = async (newBaselines) => {
    const newProfile = { ...profile, baselines: newBaselines };
    setProfile(newProfile); await saveJSON(KEY_PROFILE, newProfile);
    setEditingBaselines(false);
  };

  const handleSaveBody = async (newData) => {
    setBodyData(newData); await saveJSON(KEY_BODY, newData);
    setOpenBody(false);
  };

  const handleSavePhotos = async (newPhotos) => {
    setPhotos(newPhotos); await saveJSON(KEY_PHOTOS, newPhotos);
  };

  const handleResetAll = async () => {
    setHistory([]); setProfile(null); setBodyData([]); setPhotos([]);
    await saveJSON(KEY_HISTORY, []); await saveJSON(KEY_PROFILE, null);
    await saveJSON(KEY_BODY, []); await saveJSON(KEY_PHOTOS, []);
    await saveJSON(KEY_BACKUP, null); await saveJSON(KEY_LAST_BACKUP, null);
    setScreen("home");
  };

  const handleCreateTestProfile = (name) => {
    const id = createTestProfile(name);
    switchToProfile(id);
  };
  const handleDeleteTestProfile = (id) => {
    deleteTestProfile(id);
    setProfilesList(getProfilesList());
  };

  if (!loaded) return <div className="min-h-screen bg-stone-950 flex items-center justify-center"><Dumbbell className="text-amber-500 animate-pulse" size={40} /></div>;

  if (!profile || !profile.onboardingDone) return <OnboardingScreen onComplete={handleOnboardingComplete} />;

  const { sessions: activeSessions, rotation: activeRotation, splitKey: activeSplitKey } = getActiveProgram(profile);

  if (runningTest) return <CalibrationTestScreen onFinish={handleTestComplete} onCancel={() => setRunningTest(false)} />;
  if (openBody) return <BodyTrackScreen bodyData={bodyData} onSave={handleSaveBody} onCancel={() => setOpenBody(false)} />;
  if (openPhotos) return <PhotosScreen photos={photos} onSave={handleSavePhotos} onCancel={() => setOpenPhotos(false)} />;
  if (openData) return <DataScreen history={history} profile={profile} bodyData={bodyData} photos={photos} onImport={handleImport} onCancel={() => setOpenData(false)} />;
  if (openSplit) return <SplitChooserScreen activeSplit={activeSplitKey} onChoose={async (k) => { await handleSwitchSplit(k); setOpenSplit(false); }} onCancel={() => setOpenSplit(false)} />;
  if (editingSession) return <SessionEditor sessionKey={editingSession} session={activeSessions[editingSession]} onSave={handleSaveSession} onCancel={() => setEditingSession(null)} />;
  if (editingBaselines) return <BaselinesEditor baselines={profile.baselines} onSave={handleSaveBaselines} onCancel={() => setEditingBaselines(false)} />;

  if (pendingWorkout) {
    // pendingWorkout peut être : string (type) OU { type, readiness } après Readiness OU { type, readiness, warmedUp: true } après Warmup
    const type = typeof pendingWorkout === "string" ? pendingWorkout : pendingWorkout.type;
    const hasReadiness = typeof pendingWorkout === "object" && pendingWorkout.readiness !== undefined;
    const warmedUp = typeof pendingWorkout === "object" && pendingWorkout.warmedUp;

    if (!hasReadiness) {
      return <ReadinessScreen
        onSubmit={(readiness) => setPendingWorkout({ type, readiness })}
        onSkip={() => setPendingWorkout({ type, readiness: null })}
      />;
    }

    if (!warmedUp) {
      const template = activeSessions[type];
      const warmupType = template ? getWarmupType(template) : "full";
      return <WarmupScreen
        warmupType={warmupType}
        sessionName={template?.name || ""}
        onDone={() => { setWorkingOut({ type, readiness: pendingWorkout.readiness }); setPendingWorkout(null); }}
        onSkip={() => { setWorkingOut({ type, readiness: pendingWorkout.readiness }); setPendingWorkout(null); }}
      />;
    }
  }

  if (workingOut) {
    return <WorkoutScreen sessionType={workingOut.type} program={activeSessions} history={history}
      baselines={profile.baselines} readiness={workingOut.readiness}
      onFinish={handleFinishWorkout} onCancel={() => { if (confirm("Abandonner ?")) setWorkingOut(null); }} />;
  }

  return (
    <div className="max-w-md mx-auto bg-stone-950 min-h-screen" style={{ fontFamily: "ui-sans-serif, system-ui, sans-serif" }}>
      {ACTIVE_PROFILE_ID !== DEFAULT_PROFILE_ID && (
        <div className="bg-amber-500 text-black text-center text-[11px] font-black uppercase tracking-widest py-1.5 sticky top-0 z-50">
          Profil test — {profilesList.find(p => p.id === ACTIVE_PROFILE_ID)?.name || "Test"}
        </div>
      )}
      {screen === "home" && (
        <HomeScreen program={activeSessions} rotation={activeRotation} history={history} baselines={profile.baselines}
          bodyData={bodyData} photos={photos}
          activeSplitLabel={SPLITS[activeSplitKey]?.label}
          userName={profile.name}
          onStartWorkout={setPendingWorkout}
          onNavigate={setScreen}
          onOpenBody={() => setOpenBody(true)}
          onOpenPhotos={() => setOpenPhotos(true)} />
      )}
      {screen === "progress" && <ProgressScreen history={history} program={activeSessions} bodyData={bodyData} />}
      {screen === "history" && <HistoryScreen history={history} onDelete={handleDelete} />}
      {screen === "settings" && (
        <SettingsScreen program={activeSessions} activeSplitKey={activeSplitKey} baselines={profile.baselines}
          userName={profile.name} onSaveName={handleSaveName}
          onEditSession={setEditingSession} onEditBaselines={() => setEditingBaselines(true)}
          onRunTest={() => setRunningTest(true)}
          onOpenPhotos={() => setOpenPhotos(true)}
          onOpenBody={() => setOpenBody(true)}
          onOpenData={() => setOpenData(true)}
          onOpenSplit={() => setOpenSplit(true)}
          onResetAll={handleResetAll}
          profilesList={profilesList}
          activeProfileId={ACTIVE_PROFILE_ID}
          onSwitchProfile={switchToProfile}
          onCreateTestProfile={handleCreateTestProfile}
          onDeleteTestProfile={handleDeleteTestProfile} />
      )}
      <BottomNav active={screen} onNavigate={setScreen} />
    </div>
  );
}
