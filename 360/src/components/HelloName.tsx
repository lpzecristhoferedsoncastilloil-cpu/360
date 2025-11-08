import React from "react";
import { Entity } from "aframe-react";
import type { HelloNameProps } from "../interfaces/HelloNamePropsInterface";

const HelloName: React.FC<HelloNameProps> = ({name}) => {
    return (
        <Entity
          text = {{
            value: 'pagina web '+name,
            align: 'center',
            width: 6,
            color: 'black',
          }}
          position={{x:0, y:2, z:-3}}
        />
    )
}

export default HelloName;