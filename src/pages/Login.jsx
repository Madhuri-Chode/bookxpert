import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  function handleSubmit(e) {
    e.preventDefault();
    if (username == "madhuri@bookxpert.com" && password == "bookxpert") {
      navigate("Dashboard", {
        state: {
          username: username,
        },
      });
      return;
    }
    setError("please enter valid username or password");
    setUsername("");
    setPassword("");
  }
  return (
    <div className=" h-100 mt-30 flex flex-col justify-center items-center">
      <form
        onSubmit={(e) => handleSubmit(e)}
        className="w-fit flex flex-col gap-3 items-center"
      >
        <h1 className="text-4xl"> Welcome Back! Please Login</h1>
        <input
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          placeholder="Username"
          type="email"
          name="username"
          className="h-10 w-96 border border-gray-300 rounded-2xl px-2"
        />

        <input
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="password"
          type="password"
          name="password"
          className="h-10 w-96 border border-gray-300 rounded-2xl px-2 mt-2"
        />

        {error.length > 0 ? <p className="text-red-500">{error}</p> : null}
        <button className="bg-black text-white w-96 h-12 rounded-3xl">
          Login
        </button>
      </form>
    </div>
  );
}
