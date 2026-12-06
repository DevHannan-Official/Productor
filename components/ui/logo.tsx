import { AiArtIcon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";

const AppLogo = ({ showTitle = false }: { showTitle?: boolean }) => {
  return (
    <div className="flex items-center  gap-2">
      <div className="text-white p-3 rounded-lg bg-linear-30 from-chart-4 to-chart-2 ">
        <HugeiconsIcon icon={AiArtIcon} size={showTitle ? 22 : 36} />
      </div>
      {showTitle && (
        <span className="text-2xl font-semibold font-heading">Productor</span>
      )}
    </div>
  );
};

export default AppLogo;
