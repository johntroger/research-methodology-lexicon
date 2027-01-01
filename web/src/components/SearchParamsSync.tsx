"use client";

import { Suspense, useEffect } from "react";
import { useSearchParams, type ReadonlyURLSearchParams } from "next/navigation";

function Sync({ onChange }: { onChange: (params: ReadonlyURLSearchParams) => void }) {
  const params = useSearchParams();
  useEffect(() => {
    onChange(params);
  }, [params, onChange]);
  return null;
}

/**
 * Reports the URL query to a parent after mount. Calling useSearchParams in a large component
 * would drop that component from the prerendered HTML; only this empty node opts out instead.
 */
export default function SearchParamsSync(props: {
  onChange: (params: ReadonlyURLSearchParams) => void;
}) {
  return (
    <Suspense fallback={null}>
      <Sync {...props} />
    </Suspense>
  );
}
