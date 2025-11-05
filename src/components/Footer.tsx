export default function Footer() {
  return (
    <footer className="mt-16 border-t border-gray-200 dark:border-gray-800">
      <div className="container-page py-10 text-sm text-gray-600 dark:text-gray-400">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <p>&copy; {new Date().getFullYear()} Self-Discipline Handbook</p>
          <p>
            Built for clarity and consistency. Stay disciplined.
          </p>
        </div>
      </div>
    </footer>
  );
}
