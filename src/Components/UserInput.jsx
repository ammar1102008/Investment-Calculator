export default function UserInput({ userInput, onChange }) {
    return (
        <section id="user-input">
            <div className="input-group">
                <p>
                    <label htmlFor="">Initial Investment</label>
                    <input
                        type="number"
                        required
                        value={userInput.initialInvestment}
                        onChange={(event) => {
                            onChange(event.target.value, "initialInvestment");
                        }}
                    />
                </p>
                <p>
                    <label htmlFor="">Annual Investment</label>
                    <input
                        type="number"
                        required
                        value={userInput.annualInvestment}
                        onChange={(event) => {
                            onChange(event.target.value, "annualInvestment");
                        }}
                    />
                </p>
            </div>
            <div className="input-group">
                <p>
                    <label htmlFor="">Expected Return</label>
                    <input
                        type="number"
                        required
                        value={userInput.expectedReturn}
                        onChange={(event) => {
                            onChange(event.target.value, "expectedReturn");
                        }}
                    />
                </p>
                <p>
                    <label htmlFor="">Duration</label>
                    <input
                        type="number"
                        required
                        value={userInput.duration}
                        onChange={(event) => {
                            onChange(event.target.value, "duration");
                        }}
                    />
                </p>
            </div>
        </section>
    );
}
