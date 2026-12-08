import Form from "../src/pages/developer";
import Reviewer from "../src/pages/Review";
import {useState} from "react";
const App=()=>{

  const [page, setPage] = useState("developer");

  return (
        <div>
            <button onClick={() => setPage("developer")}>
                Developer
            </button>

            <button onClick={() => setPage("reviewer")}>
                Reviewer
            </button>

            {page === "developer" ? <Form /> : <Reviewer />}
        </div>
    );
}
export default App