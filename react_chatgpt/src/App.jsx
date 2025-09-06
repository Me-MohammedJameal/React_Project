import Counter from './Counter.jsx';
import HomeworkChecker from './HomeworkChecker.jsx';
import ShoppingList from './ShoppingList.jsx';
import ExamResult from './ExamResult.jsx';

function App() {
  const checkmark = (marks) => {
    if (marks >= 35) {
      alert("🎉 You Passed!");
    } else {
      alert("❌ You Failed, try again.");
    }
  };

  return (
    <>
      <h3>props and state</h3>
      <Counter title="My Counter" />
      <h3>conditional rendering</h3>
      <HomeworkChecker hardwork={true} />
      <h3>List</h3>
      <ShoppingList />
      <h3>Exam Results</h3>
      <ExamResult marks={44} checkmark={checkmark} />
    </>
  );
}

export default App;
