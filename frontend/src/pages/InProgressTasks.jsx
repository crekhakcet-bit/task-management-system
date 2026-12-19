import { TaskPageView } from './AllTasks';

const InProgressTasks = (props) => (
  <TaskPageView
    title="In Progress"
    subtitle="Tasks currently being worked on."
    fixedStatus="In Progress"
    {...props}
  />
);

export default InProgressTasks;
