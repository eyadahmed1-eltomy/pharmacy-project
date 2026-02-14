import { Search, Bell, Mail, User } from "lucide-react";

const DashboardHeader = () => {
  return (
    <header className="flex items-center justify-between p-6">
      <div className="relative w-96">
        <Search
          className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
          size={20}
        />
        <input
          type="text"
          placeholder="بحث"
          className="w-full bg-slate-900/50 border border-white/10 rounded-xl py-2 pl-10 pr-4 text-gray-300 focus:outline-none focus:border-cyan-500/50 transition-colors"
        />
      </div>

      <div className="flex items-center gap-6">
        <button className="relative text-gray-400 hover:text-white transition-colors">
          <Bell size={20} />
          <span className="absolute -top-1 -right-1 w-2 h-2 bg-red-500 rounded-full"></span>
        </button>
        <button className="relative text-gray-400 hover:text-white transition-colors">
          <Mail size={20} />
          <span className="absolute -top-1 -right-1 w-2 h-2 bg-cyan-500 rounded-full"></span>
        </button>

        <div className="flex items-center gap-3 pl-6 border-l border-white/10">
          <div className="w-10 h-10 rounded-full bg-linear-to-tr from-purple-500 to-blue-500 p-[2px]">
            <div className="w-full h-full rounded-full bg-slate-900 flex items-center justify-center overflow-hidden">
              <User size={24} className="text-gray-300" />
            </div>
          </div>
          <div className="hidden md:block">
            <p className="text-sm font-bold text-white">أحمد خليل</p>
            <p className="text-xs text-gray-400">متحكم</p>
          </div>
        </div>
      </div>
    </header>
  );
};

export default DashboardHeader;
