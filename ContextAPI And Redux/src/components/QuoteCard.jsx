import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { fetchQuote } from '../redux/quoteSlice'

const QuoteCard = () => {
    const dispatch = useDispatch()
    const { quote, loading, error } = useSelector((state) => state.quotes)

    useEffect(() => {
        dispatch(fetchQuote())
    },[])

    return (
        <section
            aria-label="Motivational quote"
            className="mb-8 rounded-2xl border border-blue-200 bg-gradient-to-br from-blue-50 to-indigo-100 p-5 shadow-sm dark:border-slate-700 dark:from-slate-900 dark:to-indigo-950 sm:p-6"
        >
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="min-w-0">
                    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-blue-700 dark:text-blue-300">
                        A little motivation
                    </p>
                    {loading && (
                        <p className="mt-3 text-sm text-slate-600 dark:text-slate-300" role="status">
                            Finding a quote for you...
                        </p>
                    )}
                    {!loading && error && (
                        <p className="mt-3 text-sm text-red-700 dark:text-red-300" role="alert">
                            Couldn&apos;t load a quote. Please try again.
                        </p>
                    )}
                    {!loading && !error && quote && (
                        <blockquote className="mt-3">
                            <p className="text-lg font-medium leading-relaxed text-slate-900 dark:text-white">
                                “{quote.quote}”
                            </p>
                            <footer className="mt-2 text-sm text-slate-600 dark:text-slate-300">
                                — {quote.author}
                            </footer>
                        </blockquote>
                    )}
                </div>
                <button
                    className="shrink-0 self-start rounded-lg border border-blue-300 bg-white/70 px-4 py-2 text-sm font-semibold text-blue-800 transition hover:bg-white focus:outline-none focus:ring-2 focus:ring-blue-400 disabled:cursor-not-allowed disabled:opacity-60 dark:border-slate-600 dark:bg-slate-800 dark:text-blue-200 dark:hover:bg-slate-700 sm:self-center"
                    type="button"
                    onClick={() => dispatch(fetchQuote())}
                    disabled={loading}
                >
                    {loading ? 'Loading...' : error ? 'Try again' : 'Another quote'}
                </button>
            </div>
        </section>
    )
}

export default QuoteCard
