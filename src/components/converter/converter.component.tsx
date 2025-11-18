import React, { useState } from 'react';
import { hexToRgb } from './converter.helper.tsx';

import './converter.component.css';

const ConverterComponent = () => {
  const [color, setValue] = useState({
    input: '',
    isCorrectRGB: false
  });

  const handleChangeAction = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    try {
      const color = hexToRgb(value);
      setValue({
        input: `rgb(${color.r}, ${color.g}, ${color.b})`,
        isCorrectRGB: true
      })
    } catch (e) {
      console.log(e);
      setValue({
        input: value,
        isCorrectRGB: false
      })
    }

  }

  return (
    <div className='container' style=
      {
        {background: `${color.isCorrectRGB ? color.input : 'red'}`}
      }>
      <div className='converter'>
        <input onChange={handleChangeAction} id="input" type="text" />
        <div className='result' style=
          {
            {
              background: `${color.isCorrectRGB ? color.input : '#6e1616'}`,
              color: "white"
            }
          }
        >
          {color.isCorrectRGB ? color.input : 'Ошибка!'}
        </div>
      </div>
    </div>
  )
}


export default ConverterComponent;
