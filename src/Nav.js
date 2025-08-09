import React from 'react'

const Nav = ({ navItems, selected, setSelected }) => {


    return (
        <nav>
            <ul>
                {navItems.map((item, index) => (
                    <li
                        key={item}
                        className='expanded'
                        style={selected === index
                            ? {
                                backgroundColor: 'black',
                                color: 'white'
                            } : undefined}
                        role='button'
                        // cursor='pointer'
                        onClick={() => setSelected(index)}
                    >{item}</li>)
                )}
            </ul>
        </nav>

    )
}

export default Nav
