import { useState } from "react";

type FormInput = string | number;

const useFormInput = (initialValue: FormInput) => {
  const [value, setValue] = useState<FormInput>(initialValue);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setValue(e.target.value);
  }

  const inputProps = {
    value,
    onChange: handleChange,
  }

  const clean = () => setValue(initialValue);

  return { inputProps, clean };
}

export default useFormInput;