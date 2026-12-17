
function StatCard({ title, value, description, accentColor }) {
  return (
    <div className="card p-5">
      <div className="flex items-center gap-2">
        {accentColor && (
          <span
            className={`h-2 w-2 rounded-full ${accentColor}`}
            aria-hidden="true"
          />
        )}

        <p className="muted-text text-sm">{title}</p>
      </div>

      <h3 className="heading mt-2 text-2xl font-bold">
        {value}
      </h3>

      <p className="muted-text mt-2 text-xs">
        {description}
      </p>
    </div>
  );
}

export default StatCard;
