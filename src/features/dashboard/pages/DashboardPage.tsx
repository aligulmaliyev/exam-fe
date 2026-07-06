import { ClipboardList, FileQuestion, Send, Users } from "lucide-react"
import { PageHeader } from "@/components/shared/PageHeader"
import { LoadingScreen } from "@/components/shared/LoadingScreen"
import { ErrorState } from "@/components/shared/ErrorState"
import { EmptyState } from "@/components/shared/EmptyState"
import { Card, CardContent } from "@/components/ui/card"
import { CueTile, CueGroup } from "@/components/shared/CueTile"
import { cn, getScoreColor } from "@/lib/utils"
import { useDashboardStats } from "@/features/dashboard/hooks/useDashboardStats"

export function DashboardPage() {
  const { data, isLoading, isError } = useDashboardStats()

  return (
    <div>
      <PageHeader title="İdarə paneli" />
      <div className="flex flex-col gap-6 p-4 sm:p-6">
        {isLoading && <LoadingScreen />}
        {isError && <ErrorState message="Statistika yüklənə bilmədi" />}

        {data && (
          <>
            <CueGroup title="Ümumi">
              <CueTile label="Ümumi sual" value={data.questionCount} icon={FileQuestion} color="blue" />
              <CueTile label="Ümumi imtahan" value={data.totalExams} icon={ClipboardList} color="purple" />
              <CueTile label="Dərc edilib" value={data.publishedExams} color="green" />
              <CueTile label="Cəhdlər" value={data.totalAttempts} icon={Users} color="amber" />
            </CueGroup>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <Card>
                <CardContent className="flex items-center gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-brand-primary/10">
                    <Send className="size-6 text-brand-primary" />
                  </div>
                  <div>
                    <p className={cn("text-3xl font-semibold", getScoreColor(data.overallAveragePercentage))}>{data.overallAveragePercentage}%</p>
                    <p className="text-sm text-muted-foreground">Ümumi orta bal ({data.submittedAttempts} təhvil verilmiş cəhd)</p>
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="flex items-center gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-brand-success/10">
                    <ClipboardList className="size-6 text-brand-success" />
                  </div>
                  <div>
                    <p className={cn("text-3xl font-semibold", getScoreColor(data.overallPassRate))}>{data.overallPassRate}%</p>
                    <p className="text-sm text-muted-foreground">Ümumi keçmə faizi</p>
                  </div>
                </CardContent>
              </Card>
            </div>

            <div>
              <h3 className="mb-2 px-0.5 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">Sinif üzrə statistika</h3>
              {data.gradeStats.length === 0 ? (
                <EmptyState icon="ClipboardList" title="Hələ nəticə yoxdur" description="İştirakçılar imtahan verdikcə sinif üzrə statistika burada görünəcək" />
              ) : (
                <div className="overflow-x-auto rounded-lg border">
                  <div className="min-w-[520px]">
                    <div className="grid grid-cols-[1fr_100px_1fr_100px] gap-2 border-b bg-muted/40 px-4 py-2 text-xs font-medium text-muted-foreground">
                      <span>Sinif</span>
                      <span className="text-right">Cəhd sayı</span>
                      <span>Orta bal</span>
                      <span className="text-right">Keçmə faizi</span>
                    </div>
                    {data.gradeStats.map((row) => (
                      <div key={row.grade} className="grid grid-cols-[1fr_100px_1fr_100px] items-center gap-2 border-b px-4 py-2.5 text-sm last:border-b-0">
                        <span className="font-medium">{row.grade}</span>
                        <span className="text-right tabular-nums text-muted-foreground">{row.attemptCount}</span>
                        <div className="flex items-center gap-2">
                          <div className="h-1.5 w-full max-w-[120px] rounded-full bg-muted">
                            <div className="h-1.5 rounded-full bg-brand-primary" style={{ width: `${Math.min(row.averagePercentage, 100)}%` }} />
                          </div>
                          <span className={cn("text-xs font-semibold tabular-nums", getScoreColor(row.averagePercentage))}>{row.averagePercentage}%</span>
                        </div>
                        <span className={cn("text-right text-sm font-semibold tabular-nums", getScoreColor(row.passRate))}>{row.passRate}%</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </>
        )}
      </div>
    </div>
  )
}
