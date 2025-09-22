import ActivityItem from './ActivityItem';

function ActivityFeed ({ activities })  {
  return (
    <ul className="space-y-8">
      {activities.map(activity => (
        <ActivityItem key={activity.id} activity={activity} />
      ))}
    </ul>
  );
};

export default ActivityFeed;
