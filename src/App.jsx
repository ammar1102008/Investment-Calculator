import { useState } from "react";
import Header from "./Components/Header.jsx";
import Results from "./Components/Results.jsx";
import UserInput from "./Components/UserInput.jsx";

function App() {
    const [userInput, setUserInput] = useState({
        initialInvestment: 10000,
        annualInvestment: 1200,
        expectedReturn: 6,
        duration: 10,
    });

    const inputIsValid = userInput.duration >= 1;

    function handelChange(newValue, indentifire) {
        setUserInput((prevUserInput) => {
            return {
                ...prevUserInput,
                [indentifire]: +newValue,
            };
        });
    }

    return (
        <>
            <Header></Header>
            <UserInput
                userInput={userInput}
                onChange={handelChange}
            ></UserInput>
            {inputIsValid ? (
                <Results userInput={userInput}></Results>
            ) : (
                <p className="center">
                    Please enter a duration greater than zero.
                </p>
            )}
        </>
    );
}

export default App;
