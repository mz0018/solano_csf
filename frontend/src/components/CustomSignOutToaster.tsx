
import { createRoot } from "react-dom/client";
import { LoaderCircle } from "lucide-react";

export const CustomSignOutToaster = {
  message: (message: string) => {
    const container = document.createElement("div");
    document.body.appendChild(container);

    const root = createRoot(container);

    root.render(
      <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/30 backdrop-blur-sm">
        <div className="flex items-center gap-3 rounded-xl bg-white p-5 shadow-xl">
          <LoaderCircle size={22} className="animate-spin text-gray-500" />
          <div>
            <p className="font-semibold">Signing out</p>
            <p className="text-sm text-gray-500">{message}</p>
          </div>
        </div>
      </div>
    );
  },
};
