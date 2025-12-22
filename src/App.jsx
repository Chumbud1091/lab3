import UserProfile from "./UserProfile";
import Counter from "./Counter";
import Login from "./Login";
import Card from "./Card";
import Accordion from "./Accordion";
import TodoApp from "./TodoApp";

function App() {
  const user1 = {
    name: "Jane Smith",
    email: "jane.smith@example.com",
    avatarUrl: "https://i.imgur.com/yXOvdOSs.jpg",
    imageSize: 90,
  };

  const user2 = {
    name: "Michael Johnson",
    email: "michael.johnson@example.com",
    avatarUrl: "https://i.imgur.com/1bX5QH6.jpeg",
    imageSize: 90,
  };

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center gap-8 py-10">
      <Card title="User Profile 1">
        <UserProfile userData={user1} theme="light" />
      </Card>

      <Card title="User Profile 2">
        <UserProfile userData={user2} theme="dark" />
      </Card>
      <Accordion />

      <Counter />

      <Login />

      <TodoApp />
    </div>

  );
}

export default App;