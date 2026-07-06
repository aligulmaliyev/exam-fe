import { useState } from "react"
import { KeyboardSensor, PointerSensor, useSensor, useSensors, type DragEndEvent } from "@dnd-kit/core"
import { sortableKeyboardCoordinates, arrayMove } from "@dnd-kit/sortable"
import { generateId } from "@/features/questions/constants/questionTypeConstants"
import type { QuestionOption } from "@/features/questions/types/question.types"

export interface BlankValue {
  index: number
  answers: string
  caseSensitive: boolean
}

export interface RubricRow {
  criterion: string
  maxPoints: number
}

export interface PairValue {
  left: string
  right: string
}

function defaultOptions(): QuestionOption[] {
  return [
    { id: generateId(), text: "" },
    { id: generateId(), text: "" },
    { id: generateId(), text: "" },
    { id: generateId(), text: "" },
  ]
}

function defaultOrderItems(): QuestionOption[] {
  return [
    { id: generateId(), text: "" },
    { id: generateId(), text: "" },
    { id: generateId(), text: "" },
  ]
}

function defaultPairs(): PairValue[] {
  return [
    { left: "", right: "" },
    { left: "", right: "" },
    { left: "", right: "" },
  ]
}

export function useQuestionAnswerState() {
  const [options, setOptions] = useState<QuestionOption[]>(defaultOptions())
  const [correctOptionId, setCorrectOptionId] = useState("")
  const [correctOptionIds, setCorrectOptionIds] = useState<string[]>([])
  const [correctBoolean, setCorrectBoolean] = useState(true)
  const [blanks, setBlanks] = useState<BlankValue[]>([{ index: 0, answers: "", caseSensitive: false }])
  const [keywords, setKeywords] = useState<string[]>([])
  const [minWords, setMinWords] = useState(10)
  const [maxWords, setMaxWords] = useState(300)
  const [rubric, setRubric] = useState<RubricRow[]>([{ criterion: "Məzmun", maxPoints: 5 }])
  const [pairs, setPairs] = useState<PairValue[]>(defaultPairs())
  const [distractors, setDistractors] = useState<string[]>([])
  const [orderItems, setOrderItems] = useState<QuestionOption[]>(defaultOrderItems())

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 5 } }),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates }),
  )

  function handleOptionDragEnd(event: DragEndEvent) {
    const { active, over } = event
    if (!over || active.id === over.id) return
    setOptions((prev) => {
      const oldIdx = prev.findIndex((o) => o.id === active.id)
      const newIdx = prev.findIndex((o) => o.id === over.id)
      return oldIdx === -1 || newIdx === -1 ? prev : arrayMove(prev, oldIdx, newIdx)
    })
  }

  function handleOrderDragEnd(event: DragEndEvent) {
    const { active, over } = event
    if (!over || active.id === over.id) return
    setOrderItems((prev) => {
      const oldIdx = prev.findIndex((o) => o.id === active.id)
      const newIdx = prev.findIndex((o) => o.id === over.id)
      return oldIdx === -1 || newIdx === -1 ? prev : arrayMove(prev, oldIdx, newIdx)
    })
  }

  function resetForType() {
    setOptions(defaultOptions())
    setCorrectOptionId("")
    setCorrectOptionIds([])
    setCorrectBoolean(true)
    setBlanks([{ index: 0, answers: "", caseSensitive: false }])
    setKeywords([])
    setRubric([{ criterion: "Məzmun", maxPoints: 5 }])
    setPairs(defaultPairs())
    setDistractors([])
    setOrderItems(defaultOrderItems())
  }

  function loadFromQuestion(type: string, opts: QuestionOption[] | null, correctAnswer: Record<string, unknown> | null) {
    const ca = correctAnswer ?? {}
    if (type === "ORDERING") {
      setOrderItems(opts?.length ? opts : defaultOrderItems())
    } else if (opts?.length) {
      setOptions(opts)
    }
    setCorrectOptionId((ca.correctOptionId as string) ?? "")
    setCorrectOptionIds((ca.correctOptionIds as string[]) ?? [])
    setCorrectBoolean((ca.correct as boolean) ?? true)
    const loadedBlanks = ca.blanks as { index: number; answers: string[]; caseSensitive?: boolean }[] | undefined
    setBlanks(
      loadedBlanks?.length
        ? loadedBlanks.map((b) => ({ index: b.index, answers: b.answers.join(", "), caseSensitive: !!b.caseSensitive }))
        : [{ index: 0, answers: "", caseSensitive: false }],
    )
    setKeywords((ca.keywords as string[]) ?? [])
    setMinWords((ca.minWords as number) ?? 10)
    setMaxWords((ca.maxWords as number) ?? 300)
    setRubric((ca.rubric as RubricRow[]) ?? [{ criterion: "Məzmun", maxPoints: 5 }])
    setPairs((ca.pairs as PairValue[]) ?? defaultPairs())
    setDistractors((ca.distractors as string[]) ?? [])
  }

  return {
    options, setOptions,
    correctOptionId, setCorrectOptionId,
    correctOptionIds, setCorrectOptionIds,
    correctBoolean, setCorrectBoolean,
    blanks, setBlanks,
    keywords, setKeywords,
    minWords, setMinWords,
    maxWords, setMaxWords,
    rubric, setRubric,
    pairs, setPairs,
    distractors, setDistractors,
    orderItems, setOrderItems,
    sensors, handleOptionDragEnd, handleOrderDragEnd,
    resetForType, loadFromQuestion,
  }
}

export type QuestionAnswerState = ReturnType<typeof useQuestionAnswerState>
