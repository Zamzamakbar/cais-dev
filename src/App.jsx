import useSPKData from "./pages/spk/hooks/SpkData";
import List from "./pages/spk/layouts/list";

function App() {
  const { data, statusList, loading, error } = useSPKData();

  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error.message}</div>;

  return (
    <div className="App">
      <List statusList={statusList} data={data} />
    </div>
  );
}

export default App;
