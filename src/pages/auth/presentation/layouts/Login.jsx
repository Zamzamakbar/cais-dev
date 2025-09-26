import React from "react";
import Container from "../../../../shared/presentation/components/container/Container";
import Modal from "../../../../shared/presentation/components/modal/Modal";
import Button from "../../../../shared/presentation/components/button/Button";
import useLogin from "../../hooks/useLogin";

function Login() {
  const { username, password, error, loading, handleSubmit, handleInputChange } = useLogin();

  return (
    <Container className="text-center flex items-center justify-center h-screen">
      <Modal isOpen={true} onClose={() => {}}>
        <h2 className="text-2xl font-bold mb-4">Login</h2>
        {error && <p className="text-red-500 mb-4">{error}</p>}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <input
              type="text"
              name="username"
              value={username}
              onChange={handleInputChange}
              placeholder="Username"
              className="w-full p-2 border rounded"
              required
              disabled={loading}
            />
          </div>
          <div>
            <input
              type="password"
              name="password"
              value={password}
              onChange={handleInputChange}
              placeholder="Password"
              className="w-full p-2 border rounded"
              required
              disabled={loading}
            />
          </div>
          <Button variant="success" type="submit" rounded="lg" size="md" disabled={loading}>
            {loading ? "Memuat..." : "Login"}
          </Button>
        </form>
      </Modal>
    </Container>
  );
}

export default Login;