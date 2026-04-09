import TextField from '@mui/material/TextField';
import * as React from 'react';
import {Controller} from 'react-hook-form'

export default function MyTextFields(props) {
  const {lable,width,placeholder,name,control} = props
  return (

    <Controller
    name = {name}
    control = {control}
    render={({
        field:{onChange, value},
        fieldState:{error},
        formState

    }) => (
        <TextField 
        sx={{width:{width}}}
        onChange={onChange}
        value={value || ""}
        id="standard-basic" 
        label= {lable} 
        variant="standard" 
        placeholder= {placeholder}
        error = {!!error}
        helperText = {error?.message}
      />

    )
    }/>    
  );
}
