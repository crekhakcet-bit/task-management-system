import { TaskPageView } from './AllTasks';

const CompletedTasks = (props) => (
  <TaskPageView
    title="Completed Tasks"
    subtitle="Tasks that have been finished."
    fixedStatus="Completed"
    {...props}
  />
);

export default CompletedTasks;
