import { Button } from "./components/atoms/Button";
import { Board } from "./components/organisms/Board";
import { WinnerLabel } from "./components/organisms/WinnerLabel";
import "./styles.css";
import { resetGame } from "./actions/boardActions";
import { useDispatch } from "react-redux";
import { TimeLabel } from "./components/organisms/TimeLabel";
import { TurnLabel } from "./components/organisms/TurnLabel";

export default function App() {
  const dispatch = useDispatch();
  return (
    <div>
      <div className="flex flex-col items-center justify-center gap-y-2">
        <div className="text-2xl">Kółko i krzyżyk</div>
        <div className="my-2">
          <Button onClick={() => dispatch(resetGame())}>Restartuj</Button>
        </div>
        <WinnerLabel />
        <TurnLabel />
        <TimeLabel />
      </div>
      <div className="flex mt-3 items-center justify-center">
        <Board />
      </div>
    </div>
  );
}
