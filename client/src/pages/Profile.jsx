import { currentUser } from '../data/user'

const emptySections = [
  {
    title: 'My listings',
    message: 'Your listings will appear here once accounts and the backend are built.',
  },
  {
    title: 'Borrowing history',
    message: 'Items you borrow or rent will be tracked here after transactions are built.',
  },
]

function Profile() {
  const initial = currentUser.name.charAt(0).toUpperCase()

  return (
    <div>
      <h1 className="font-heading text-3xl font-bold text-gray-900 dark:text-white">
        Profile
      </h1>
      <p className="mt-2 text-gray-600 dark:text-gray-300">
        Your student details on CampusLoop.
      </p>

      <div className="mt-6 flex items-center gap-4 rounded-2xl border border-gray-200 bg-white p-5 shadow-sm dark:border-white/10 dark:bg-night-card md:max-w-lg">
        <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-brand-600 text-2xl font-bold text-white">
          {initial}
        </div>
        <div>
          <h2 className="font-heading text-xl font-semibold text-gray-900 dark:text-white">
            {currentUser.name}
          </h2>
          <p className="text-sm text-gray-600 dark:text-gray-300">
            {currentUser.email}
          </p>
          <p className="mt-1 text-sm text-gray-600 dark:text-gray-300">
            {currentUser.college} · {currentUser.location}
          </p>
        </div>
      </div>

      <div className="mt-6 grid gap-4 md:grid-cols-2">
        {emptySections.map((section) => (
          <div
            key={section.title}
            className="rounded-2xl border border-dashed border-gray-300 bg-white p-5 dark:border-white/20 dark:bg-night-card"
          >
            <h2 className="font-heading text-lg font-semibold text-gray-900 dark:text-white">
              {section.title}
            </h2>
            <p className="mt-2 text-sm text-gray-600 dark:text-gray-300">
              {section.message}
            </p>
          </div>
        ))}
      </div>

      <p className="mt-4 text-sm text-gray-500 dark:text-gray-400">
        Demo profile. Real account details will appear after login is built.
      </p>
    </div>
  )
}

export default Profile