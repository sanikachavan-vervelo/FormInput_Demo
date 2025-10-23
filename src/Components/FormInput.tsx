import React from 'react'
import { TextInput } from "@mantine/core";

interface FormInputProps{
    label: string;
    name: string;
    value: string;
    type? :string;
    onChange : (e:React.ChangeEvent<HTMLInputElement>) => void;
}

function FormInput({label,name,value,type="text",onChange}:FormInputProps) {
  return (
    <TextInput
        label={label}
        name={name}
        value={value}
        type={type}
        onChange={onChange}
        required
    /> 
  )
}

export default FormInput