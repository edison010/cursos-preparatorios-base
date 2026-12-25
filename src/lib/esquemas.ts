import { z } from "zod";

export const seguimientoSchema = z.object({
  inscripcionId: z.string().cuid(),
  medio: z.enum(["LLAMADA", "CORREO", "WHATSAPP", "VIDEOCONFERENCIA", "PRESENCIAL"]),
  accion: z.string().min(5, "Describe lo que hiciste").max(500),
  compromisos: z.string().max(500).optional(),
});

export const actividadSchema = z.object({
  nombre: z.string().min(3).max(120),
  tipo: z.enum(["CERTIFICADO", "PROYECTO"]),
  ponderacion: z.number().min(1).max(100),
  fechaLimite: z.coerce.date(),
});
