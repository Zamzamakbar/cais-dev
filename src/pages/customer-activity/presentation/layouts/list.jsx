import { useState } from "react";
import "react-toastify/dist/ReactToastify.css";
import ActivityFeed from "../components/ActivityFeed";
import FilterForm from "../components/FilterForm";
import useDummyActivities from "../../hooks/useDummyActivities";
import Loader from "../../../../shared/presentation/components/Loader";
import NoResults from "../../../../shared/presentation/components/NoResults";
import AddPageButton from "../../../../shared/presentation/components/button/AddPageButton";
import Title from "../../../../shared/presentation/components/Title";

function ListActivity() {
  // 1. Remove manual state management and use the custom hook instead.
  //    The hook already provides 'activities' and 'loading' states.
  const { activities, loading } = useDummyActivities();
  const [filters, setFilters] = useState({});

  // 2. The loadActivities function and its useEffect are no longer needed,
  //    as the useDummyActivities hook handles the data loading logic.
  //    You can safely remove them.

  const handleFilterSubmit = (newFilters) => {
    // For a dummy data hook, this will only update the filters state.
    // It won't trigger a new fetch unless your hook is modified to depend on it.
    setFilters(newFilters);
  };

  const handleLoadMore = () => {
    // The dummy data hook does not support pagination.
    // This function will not work with your current setup.
    // You can either disable the button or show a message.
  };

  return (
    <div className="container mx-auto p-4">
      <div className="bg-background dark:bg-gray-600 rounded-lg shadow-lg overflow-hidden">
        <div className="p-6">
         <Title as="h2" className="text-2xl font-semibold text-gray-900 dark:text-gray-100"subtitle={"Sales / Customer Activity"}>
            Customer Activity
          </Title>
          <AddPageButton
            text="Tambah Activity"
            route="/customer-activity/add"
          />
          <FilterForm onSubmit={handleFilterSubmit} />
          <div className="mt-8">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-xl font-semibold text-gray-700">
                Activity Feed
              </h3>
              <div className="text-sm text-gray-500">
                Menampilkan{" "}
                <span className="font-bold">{activities.length}</span> aktivitas
              </div>
            </div>
            {loading && <Loader />}
            {!loading && activities.length === 0 && <NoResults />}
            {!loading && activities.length > 0 && (
              <ActivityFeed activities={activities} />
            )}

            {/* 3. Disable the 'Load More' button since dummy data is not paginated. */}
            <div className="text-center mt-6">
              <button
                onClick={handleLoadMore}
                className="bg-gray-400 text-white font-medium py-2 px-4 rounded-md"
                disabled // Disable the button to prevent accidental clicks
              >
                Muat Lebih Banyak (Tidak Aktif)
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ListActivity;
