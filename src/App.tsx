import Alert from "./components/Alert";
import ListGroup from "./components/ListGroup";
import Button from "./components/Button";
import { useState } from "react";
import DismissableAlert from "./components/DismissableAlert";

function App() {
  let items = ["New York", "San Francisco", "Tokyo", "Skopje", "Belgrade"];
  const handleSelectItem = (item: string) => {
    console.log(item);
  };

  const [alertVisible, setAlertVisibility] = useState(false);

  return (
    <div>
      <ListGroup
        items={items}
        heading="List of cities"
        onSelectItem={handleSelectItem}
      />
      <br />
      <Alert>
        Hello <span>World</span>
      </Alert>

      <br />
      <Button color="secondary" onClick={() => console.log("Button clicked;")}>
        My Button
      </Button>

      <br />
      <br />
      <br />
      {alertVisible && (
        <DismissableAlert onClose={() => setAlertVisibility(false)}>
          My Alert
        </DismissableAlert>
      )}
      <Button onClick={() => setAlertVisibility(true)}>My Alert Button</Button>
    </div>
  );
}

export default App;
