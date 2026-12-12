import Workspace from "../../components/workspace/Workspace";
import { jobs } from "../../public/demo/data.mjs";

export default function WorkspacePage() {
  return <Workspace jobs={jobs} />;
}
