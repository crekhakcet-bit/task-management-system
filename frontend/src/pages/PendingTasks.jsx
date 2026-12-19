import { TaskPageView } from './AllTasks';

const PendingTasks = (props) => (
  <TaskPageView
    title="Pending Tasks"
    subtitle="Tasks waiting to be started."
    fixedStatus="Pending"
    {...props}
  />
);

export default PendingTasks;
