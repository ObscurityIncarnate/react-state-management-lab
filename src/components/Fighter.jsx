const Fighters = ({fighter, children})=>{
    return (
        <li >
            <img src={fighter.img} alt="" />
            <p>{fighter.name}</p>
            <p>Price: {fighter.price}</p>
            <p>Strength: {fighter.strength}</p>
            <p>Agility: {fighter.agility}</p>
           {children}
        </li>
    )
}

export default Fighters