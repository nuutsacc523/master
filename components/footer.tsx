export function Footer() {
  return (
    <footer className="border-t border-gray-800 bg-black/50 backdrop-blur-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col sm:flex-row justify-between items-center space-y-4 sm:space-y-0">
          <div className="text-gray-400 text-sm">
            © 2025 bonkmobile.
          </div>
          
          <div className="text-gray-500 text-xs text-center sm:text-right max-w-md">
            Not affiliated with Solana Mobile.
            <br />
            bonkmobile is an independent mobile experience for the Bonk.fun ecosystem.
          </div>
        </div>
      </div>
    </footer>
  );
}