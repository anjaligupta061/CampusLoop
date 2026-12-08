import { MessageCircle } from 'lucide-react'

function Messages() {
  return (
    <div>
      <h1 className="font-heading text-3xl font-bold text-gray-900 dark:text-white">
        Messages
      </h1>
      <p className="mt-2 text-gray-600 dark:text-gray-300">
        Chat privately with other students about listings and lost items.
      </p>

      <div className="mt-6 grid gap-4 md:grid-cols-3">
        <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-white/10 dark:bg-night-card md:col-span-1">
          <h2 className="font-heading text-lg font-semibold text-gray-900 dark:text-white">
            Conversations
          </h2>
          <p className="mt-3 text-sm text-gray-600 dark:text-gray-300">
            No conversations yet.
          </p>
        </div>

        <div className="flex min-h-[260px] flex-col items-center justify-center rounded-2xl border border-dashed border-gray-300 bg-white p-5 text-center dark:border-white/20 dark:bg-night-card md:col-span-2">
          <MessageCircle size={36} className="text-brand-500/60" />
          <h2 className="mt-3 font-heading text-lg font-semibold text-gray-900 dark:text-white">
            Select a conversation
          </h2>
          <p className="mt-2 max-w-sm text-sm text-gray-600 dark:text-gray-300">
            Real-time messaging will be available once accounts and the backend are built.
          </p>
        </div>
      </div>
    </div>
  )
}

export default Messages