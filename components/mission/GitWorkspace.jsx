'use client'
import { WorkingDirectory } from '@/components/visualizer/WorkingDirectory'
import { StagingArea } from '@/components/visualizer/StagingArea'
import { RepositoryArea } from './RepositoryArea'

export function GitWorkspace({ workingFiles, stagedFiles, commits, commitList }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 p-6 flex flex-col gap-6">
      <WorkingDirectory files={workingFiles} bare />
      <div className="border-t border-white/10" />
      <StagingArea files={stagedFiles} bare />
      <div className="border-t border-white/10" />
      <RepositoryArea commits={commits} commitList={commitList} />
    </div>
  )
}
