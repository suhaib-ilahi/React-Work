import MatrixQuadrant from './MatrixQuadrant'
import { quadrants } from './quadrants'

const EisenhowerMatrix = () => (
    <section className="mx-auto w-full max-w-3xl rounded-3xl bg-stone-100 p-3 shadow-sm dark:bg-slate-900 sm:p-8" aria-label="Eisenhower matrix">
        <h2 className="mb-4 text-center text-xl font-bold tracking-tight text-slate-900 dark:text-white sm:mb-5 sm:text-2xl">
            The Eisenhower Matrix
        </h2>

        <div className="grid grid-cols-[1.5rem_repeat(2,minmax(0,1fr))] text-center sm:grid-cols-[2.5rem_repeat(2,minmax(0,1fr))]">
            <div />
            <div className="pb-2 text-xs font-semibold text-slate-800 dark:text-slate-200 sm:pb-3 sm:text-sm">Urgent</div>
            <div className="pb-2 text-xs font-semibold text-slate-800 dark:text-slate-200 sm:pb-3 sm:text-sm">Not urgent</div>

            <div className="flex items-center justify-center">
                <span className="-rotate-90 whitespace-nowrap text-xs font-semibold text-slate-800 dark:text-slate-200 sm:text-sm">Important</span>
            </div>
            <MatrixQuadrant quadrant={quadrants[0]} />
            <MatrixQuadrant quadrant={quadrants[1]} />

            <div className="flex items-center justify-center">
                <span className="-rotate-90 whitespace-nowrap text-xs font-semibold text-slate-800 dark:text-slate-200 sm:text-sm">Not important</span>
            </div>
            <MatrixQuadrant quadrant={quadrants[2]} />
            <MatrixQuadrant quadrant={quadrants[3]} />
        </div>
    </section>
)

export default EisenhowerMatrix
