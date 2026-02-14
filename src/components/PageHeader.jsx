import { ChevronLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";

const PageHeader = ({ title, subtitle, children, backButton }) => {
  const navigate = useNavigate();
  return (
    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
      <div className="flex items-center gap-3">
        {backButton && (
          <button
            onClick={() => navigate(-1)}
            className="p-2 rounded-xl glass glass-hover text-gray-400 hover:text-white transition-colors"
          >
            <ChevronLeft size={20} />
          </button>
        )}
        <div>
          <h1 className="text-2xl font-bold text-white">{title}</h1>
          {subtitle && <p className="text-sm text-gray-400 mt-1">{subtitle}</p>}
        </div>
      </div>
      {children && <div className="flex items-center gap-3">{children}</div>}
    </div>
  );
};

export default PageHeader;
