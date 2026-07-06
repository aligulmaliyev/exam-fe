import { createBrowserRouter, Navigate } from "react-router-dom"
import { AppLayout } from "@/layouts/AppLayout"
import { AuthLayout } from "@/layouts/AuthLayout"
import { AuthGuard, GuestGuard } from "@/routes/guards/AuthGuard"
import { LoginPage } from "@/features/auth/pages/LoginPage"
import { DashboardPage } from "@/features/dashboard/pages/DashboardPage"
import { QuestionsPage } from "@/features/questions/pages/QuestionsPage"
import { QuestionFormPage } from "@/features/questions/pages/QuestionFormPage"
import { ExamsPage } from "@/features/exams/pages/ExamsPage"
import { ExamFormPage } from "@/features/exams/pages/ExamFormPage"
import { ResultsOverviewPage } from "@/features/exams/pages/ResultsOverviewPage"
import { InfoEntryPage } from "@/features/landing/pages/InfoEntryPage"
import { ExamTakePage } from "@/features/exam-taking/pages/ExamTakePage"

export const router = createBrowserRouter([
  // ── Admin (D365 BC design, ported from campus-admin-fe) ──────────────────────
  {
    element: <GuestGuard />,
    children: [
      {
        element: <AuthLayout />,
        children: [{ path: "/admin/login", element: <LoginPage /> }],
      },
    ],
  },
  {
    element: <AuthGuard />,
    children: [
      {
        element: <AppLayout />,
        children: [
          { path: "/admin", element: <DashboardPage /> },
          { path: "/admin/questions", element: <QuestionsPage /> },
          { path: "/admin/questions/create", element: <QuestionFormPage /> },
          { path: "/admin/questions/:id/edit", element: <QuestionFormPage /> },
          { path: "/admin/exams", element: <ExamsPage /> },
          { path: "/admin/exams/create", element: <ExamFormPage /> },
          { path: "/admin/exams/:id/edit", element: <ExamFormPage /> },
          { path: "/admin/results", element: <ResultsOverviewPage /> },
        ],
      },
    ],
  },
  // ── Public exam-taking (ported from campus-admin-fe's features/student-exam) ─
  { path: "/:publicToken", element: <InfoEntryPage /> },
  { path: "/:publicToken/attempt/:attemptId", element: <ExamTakePage /> },
  { path: "*", element: <Navigate to="/admin" replace /> },
])
