import { useEffect } from "react";

export function usePageTitle(page) {
  useEffect(() => {
    document.title = page
      ? `${page} · Abiodun Oladoyin`
      : "Abiodun Oladoyin · Senior Application Developer";
  }, [page]);
}
