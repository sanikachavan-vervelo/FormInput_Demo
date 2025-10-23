import { useState } from "react";
import { Button, Paper, Title } from "@mantine/core";
import FormInput from "../Components/FormInput";
import { useNavigate } from "react-router-dom";
import '../App.css'

interface LoginProps {
  registeredUser: { name: string; email: string; password: string } | null;
}

export default function Login({ registeredUser }: LoginProps) {
  const [data, setData] = useState({ email: "", password: "" });
 const navigate = useNavigate()

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) =>
    setData({ ...data, [e.target.name]: e.target.value });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!data.email || !data.password) {
      alert("Please fill all fields");
      return;
    }

    if (!registeredUser) {
      alert("No user registered. Please register first.");
      return;
    }

    if (data.email === registeredUser.email && data.password === registeredUser.password) {
      alert(`Login successful \nWelcome ${registeredUser.name}`);
      navigate('/home')
    } else {
      alert("Email or password incorrect ");
    }
  };

  return (
    <Paper >
      <Title ta="center">Login</Title>
      <form className="form" onSubmit={handleSubmit}>
        <FormInput label="Email" name="email" value={data.email} onChange={handleChange} />
        <FormInput label="Password" name="password" type="password" value={data.password} onChange={handleChange} />
        <br />
        <Button type="submit" fullWidth mt="md" color="orange">Login</Button>
        <br />
        <br />
        <a onClick={() => navigate("/")}>Go back and Register</a>   
      </form>
      
    </Paper>
  );
}
