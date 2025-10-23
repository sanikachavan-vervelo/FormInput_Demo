import { useState } from "react";
import { Button, Paper, Title } from "@mantine/core";
import { useNavigate } from "react-router-dom";
import FormInput from "../Components/FormInput";
import '../App.css'

interface RegisterProps {
  setRegisteredUser: React.Dispatch<React.SetStateAction<{ name: string; email: string; password: string } | null>>;
}

export default function Register({ setRegisteredUser }: RegisterProps) {
  const [user, setUser] = useState({ name: "", email: "", password: "" });
  const navigate = useNavigate();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) =>
    setUser({ ...user, [e.target.name]: e.target.value });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!user.name || !user.email || !user.password) {
      alert("Please fill all fields");
      return;
    }
    setRegisteredUser({ ...user });
    alert("Registration successful 🎉");
    navigate("/login");
  };

  return (
    <Paper>
      <Title ta="center">Register</Title>
      <form className="form" onSubmit={handleSubmit}>
        <FormInput label="Name" name="name" value={user.name} onChange={handleChange} />
        <FormInput label="Email" name="email" value={user.email} onChange={handleChange} />
        <FormInput label="Password" name="password" type="password" value={user.password} onChange={handleChange} />
        <br />
        <Button type="submit" fullWidth mt="md" color="green">Register</Button>
      </form>
    </Paper>
  );
}
