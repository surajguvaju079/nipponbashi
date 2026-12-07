import { Icon } from "./Icon";
export function Schedule({
  onEnquire,
}: {
  onEnquire: (topic: string) => void;
}) {
  return (
    <section className="schedule" id="schedule">
      <div className="wrap schedule-inner">
        <span className="schedule-icon">
          <Icon name="clock" />
        </span>
        <div>
          <span className="eyebrow">MAKE ROOM FOR YOUR NEXT CHAPTER</span>
          <h2>A class that fits your next step.</h2>
          <p>
            Ask about current intakes, class times, and the right level for you.
          </p>
        </div>
        <button
          className="btn btn-primary"
          onClick={() => onEnquire("Class schedule enquiry")}
        >
          Check class availability
        </button>
      </div>
    </section>
  );
}
