import TextField from '@mui/material/TextField';
import * as React from 'react';
import {Controller} from 'react-hook-form'

export default function MyMultilineTextFields(props) {
  const {lable,width,placeholder,name,control} = props
  return (

    <Controller
    name = {name}
    control = {control}
    render={({
        field:{onChange, value},
        fieldState: {error}
    }) => (
        
      <TextField
          id="standard-multiline-static"
          sx={{width:{width}}}
          onChange={onChange}
          value={value || ""}
          label= {lable}
          multiline
          rows={1}
          variant="standard"
          placeholder= {placeholder}
          error= {!!error}
          helperText= {error?.message}
        />

    )
    }/>    
  );
}
