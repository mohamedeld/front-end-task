import { TaskContainer, TaskModal } from "@/components";
import { COLUMNS } from "@/constants";
import { Actions } from "@/lib";
import { ColumnId } from "@/types";
import Box from "@mui/material/Box";
import {
  dehydrate,
  HydrationBoundary,
  QueryClient,
} from "@tanstack/react-query";
import React, { Suspense } from "react";

export default async function HomePage() {
  const queryClient = new QueryClient();

  // Prefetch all columns in parallel
  await Promise.all(
    COLUMNS.map((column) =>
      queryClient.prefetchInfiniteQuery({
        queryKey: ["tasks", column.id, ""],
        queryFn: ({ pageParam = 1 }) =>
          Actions.task.getTasks({
            column: column.id as ColumnId,
            page: pageParam,
            limit: 10,
          }),
        initialPageParam: 1,
      }),
    ),
  );
  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <React.Fragment>
        <Box
          sx={{
            flex: 1,
            overflow: "hidden",
            pt: 2,
            position: "relative",
            zIndex: 1,
          }}
        >
          <Suspense fallback={null}>
            <TaskContainer />
          </Suspense>
        </Box>

        <TaskModal />
      </React.Fragment>
    </HydrationBoundary>
  );
}
