import { DragDropContext } from "@hello-pangea/dnd";
import { BoardStateInput } from "@vizionboard/validation";
import { useEffect } from "react";
import { useSelector } from "react-redux";
import { RootState } from "~/app/store";
import AddColumn from "./column/AddColumn";
import Column from "./column/Column";
import { useAppDispatch } from "~/app/hooks";
import WidgetsIcon from "@mui/icons-material/Widgets";
import CalendarTodayIcon from "@mui/icons-material/CalendarToday";
import { useBoardDnd } from "~/hooks/useBoardDnd";
import { fetchColumns } from "~/features/boardSlice";

function Board() {
  const dispatch = useAppDispatch();
  const columns = useSelector(
    (state: RootState) => state.column.entities as BoardStateInput[],
  );
  const { handleDragEnd } = useBoardDnd(columns);

  useEffect(() => {
    dispatch(fetchColumns());
  }, [dispatch]);

  const date: Date = new Date();

  return (
    <div className="flex flex-col h-full gap-4 overflow-hidden">
      <div className="flex justify-between p-4">
        <div className="col-span-3 flex flex-col justify-center">
          <p className="font-semibold text-2xl">Good Morning, 👋</p>
          <p className="font-light text-gray-500">
            Small steps make big progress.Keep going!
          </p>
        </div>

        <div className="flex justify-end items-center">
          <div className="flex items-center gap-2 h-2/3 text-gray-400 bg-gray-100 p-3 rounded-xl">
            <CalendarTodayIcon className="w-5 h-5" />
            {date.toLocaleDateString("en-US", {
              day: "numeric",
              month: "short",
              year: "numeric",
            })}
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-x-auto">
        <div className="flex h-full gap-4">
          <DragDropContext onDragEnd={handleDragEnd}>
            {columns &&
              columns.map((column) => {
                return <Column key={column.uuid} column={column} />;
              })}
          </DragDropContext>
          <div className="flex justify-center items-center min-w-100 rounded-2xl text-gray-500 border-2 bg-gray-100 border-gray-300 border-dashed bg-clip-padding p-3">
            <div className="flex flex-col items-center gap-4">
              <div className="font-bold text-xl">Add Columns</div>
              <div className="">Organize your workflow with new columns.</div>
              <AddColumn />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Board;
