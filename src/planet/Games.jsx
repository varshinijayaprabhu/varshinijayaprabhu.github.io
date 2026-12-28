// Games.jsx: optional games for a project planet. The story waits, and goes on when the visitor closes this.
import { useEffect, useRef, useState } from "react";

export default function Games({ games, onClose }) {
  const box = useRef(null);
  const [pick, setPick] = useState(null);
  const game = games.find((g) => g.id === pick);

  useEffect(() => {
    const dialog = box.current;
    dialog.showModal();
    return () => dialog.close();
  }, []);

  return (
    <dialog
      className="g-dialog"
      ref={box}
      aria-label="Games"
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
    >
      <div className="g-in">
        <div className="g-head">
          <h2>{game ? game.name : "Want to play?"}</h2>
          <button className="w-btn soft" onClick={onClose}>
            Back to the story
          </button>
        </div>
        {game ? (
          <>
            <game.Play />
            <div className="g-row">
              <button className="w-btn soft" onClick={() => setPick(null)}>
                Other games
              </button>
            </div>
          </>
        ) : (
          <>
            <p>These are just for fun. The story is waiting exactly where you left it.</p>
            <div className="g-pick">
              {games.map((g) => (
                <button key={g.id} onClick={() => setPick(g.id)}>
                  <b>{g.name}</b>
                  <span>{g.about}</span>
                </button>
              ))}
            </div>
          </>
        )}
      </div>
    </dialog>
  );
}
