import {
  Bike,
  Blocks,
  Building2,
  Dices,
  Dumbbell,
  Goal,
  HeartPulse,
  Landmark,
  Layers,
  LayoutGrid,
  Monitor,
  Network,
  Package,
  PersonStanding,
  Shapes,
  Trophy,
  Volleyball,
  Weight,
  Wrench,
  type LucideIcon,
} from "lucide-react";
import type { ApartadoId, IconoNecesidad } from "@/data/apartados";

/** Icono de cada apartado (botones de la portada y menú). */
export const ICONO_APARTADO: Record<ApartadoId, LucideIcon> = {
  box: Dumbbell,
  instalaciones: Wrench,
  concellos: Landmark,
  catalogo: LayoutGrid,
};

/** Icono de cada tarjeta de necesidad. Todos de la misma familia (lucide, trazo fino). */
export const ICONO_NECESIDAD: Record<IconoNecesidad, LucideIcon> = {
  fuerza: Dumbbell,
  cardio: HeartPulse,
  pesoLibre: Weight,
  funcional: Blocks,
  suelo: Layers,
  almacenaje: Package,
  padel: Volleyball,
  pabellon: Building2,
  porteria: Goal,
  red: Network,
  canasta: Trophy,
  marcador: Monitor,
  entrenamiento: Bike,
  gimnasia: PersonStanding,
  psicomotricidad: Shapes,
  juegos: Dices,
};
