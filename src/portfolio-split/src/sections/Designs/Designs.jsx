import { useArcMode } from "../../hooks/useArcMode";
import { DesignsStage } from "./DesignsStage";
import { DesignsGrid } from "./DesignsGrid";

export function Designs() {
  const arc = useArcMode();
  return arc ? <DesignsStage /> : <DesignsGrid />;
}
