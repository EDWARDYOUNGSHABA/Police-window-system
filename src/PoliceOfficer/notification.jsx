function Notification() {
  const notifications = [
    "New case assigned to you",
    "Court hearing tomorrow",
    "Case update required"
  ];

  return (
    <div>
      <h2 className="text-xl font-bold mb-4">Notifications</h2>

      <ul className="space-y-2">
        {notifications.map((note, index) => (
          <li key={index} className="border p-3 bg-white shadow">
            {note}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Notification;