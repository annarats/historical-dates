import './styles/global.scss';
import HistoricalDates from './components/HistoricalDates';
import { timePeriods } from './data/timePeriods';

const App = () => {
  return (
    <div>
      <HistoricalDates periods={timePeriods} />
    </div>
  );
};

export default App;