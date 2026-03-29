"use client";

import { Suspense } from "react";
import { SearchForm } from "../molecules/SearchForm";
import { SearchFormSkeleton } from "../skeletons";

export const SearchFormContainer = () => {
  return (
    <Suspense fallback={<SearchFormSkeleton />}>
      <SearchForm />
    </Suspense>
  );
};
