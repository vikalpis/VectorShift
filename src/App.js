import { PipelineToolbar } from './toolbar';
import { PipelineUI } from './ui';
import { SubmitButton } from './submit';

function App() {
  return (
    <div  className="min-h-screen 
    bg-gray-100 dark:bg-gray-950 
    text-gray-900 dark:text-gray-100 
    transition-colors duration-300">
      <PipelineToolbar />
      <PipelineUI />
      <SubmitButton />
    </div>
  );
}

export default App;
