import React from 'react'

export default function Box(props) {
    return (
        <div className={props.childContainer}>
            {props.children}
        </div>
    )
}
