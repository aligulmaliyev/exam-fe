import { clsx, type ClassValue } from "clsx"
import { format, formatDistanceToNow } from "date-fns"
import { twMerge } from "tailwind-merge"
import { GRADE_EXCELLENT, GRADE_GOOD, GRADE_PASSING } from "@/lib/constants"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function getInitials(firstName: string, lastName: string): string {
  return `${firstName[0] ?? ""}${lastName[0] ?? ""}`.toUpperCase()
}

export function formatDate(date: string | Date) {
  return format(new Date(date), "dd.MM.yyyy")
}

export function formatDateTime(date: string | Date) {
  return format(new Date(date), "dd.MM.yyyy HH:mm")
}

export function formatPhone(phone: string) {
  return phone.replace(/(\+994)(\d{2})(\d{3})(\d{2})(\d{2})/, "$1 ($2) $3-$4-$5")
}

export function getRelativeTime(date: string | Date) {
  return formatDistanceToNow(new Date(date), { addSuffix: true })
}

export function getScoreColor(score: number): string {
  if (score < GRADE_PASSING) return "text-red-600"
  if (score < GRADE_GOOD) return "text-yellow-600"
  if (score < GRADE_EXCELLENT) return "text-green-600"
  return "text-emerald-700"
}

export function getScoreBgColor(score: number): string {
  if (score < GRADE_PASSING) return "bg-red-100 text-red-700"
  if (score < GRADE_GOOD) return "bg-yellow-100 text-yellow-700"
  if (score < GRADE_EXCELLENT) return "bg-green-100 text-green-700"
  return "bg-emerald-100 text-emerald-700"
}

export function truncate(text: string, max: number): string {
  return text.length > max ? text.slice(0, max) + "…" : text
}

export function calculatePercentage(score: number, total: number): number {
  if (!total) return 0
  return Math.round((score / total) * 100)
}
