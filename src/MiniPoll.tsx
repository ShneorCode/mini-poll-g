import React, { useState } from "react";
import "./MiniPoll.css";

export default function MiniPoll() {
  const [options, setOptions] = useState<string[]>(["React", "Vue", "Svelte"]);
  const [votes, setVotes] = useState<number[]>([0, 0, 0]);
  const [showResults, setShowResults] = useState<boolean>(false);
  const [newOption, setNewOption] = useState<string>("");
  const [error, setError] = useState<string>("");

  const handleVote = (index: number) => {
    const newVotes = [...votes];
    newVotes[index] += 1;
    setVotes(newVotes);
  };

  const handleReset = () => {
    setVotes(votes.map(() => 0));
  };

  const handleAddOption = () => {
    if (newOption.trim() === "") {
      setError("Please enter a name.");
      return;
    }
    setOptions([...options, newOption]);
    setVotes([...votes, 0]);
    setNewOption("");
    setError("");
  };

  const getLeader = (): string => {
    if (votes.every((v) => v === 0)) return "No leader yet.";
    const maxVotes = Math.max(...votes);
    const leaders = options.filter((_, i) => votes[i] === maxVotes);
    return leaders.length > 1 ? "It’s a tie!" : `Leader: ${leaders[0]}`;
  };

  return (
    <div className="poll-container">
      <h2 className="poll-title">Mini Poll</h2>
      {showResults && options.length > 0 && (
        <div className="poll-leader">{getLeader()}</div>
      )}
      {options.length === 0 ? (
        <p className="poll-empty">No options yet.</p>
      ) : (
        <ul className="poll-list">
          {options.map((opt, i) => (
            <li key={i} className="poll-item">
              <span>
                {opt} {showResults && <span className="poll-votes">({votes[i]})</span>}
              </span>
              <button onClick={() => handleVote(i)}>Vote</button>
            </li>
          ))}
        </ul>
      )}
      <div className="poll-controls">
        <button onClick={() => setShowResults(!showResults)}>Toggle Results</button>
        <button onClick={handleReset}>Reset Votes</button>
      </div>
      <div className="poll-add">
        <input
          type="text"
          value={newOption}
          onChange={(e) => setNewOption(e.target.value)}
          placeholder="New option"
        />
        <button onClick={handleAddOption}>Add</button>
        {error && <div className="poll-error">{error}</div>}
      </div>
    </div>
  );
}
