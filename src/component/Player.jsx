import React, { use, useState } from 'react';

const Player = ({usePlayers}) => {
    const initialPlayers = use(usePlayers);

    const [players, setPlayers] = useState(initialPlayers);

    const handlePlayer = e => {
        e.preventDefault();
        const name = e.target.name.value;
        const email = e.target.email.value;
        const position = e.target.position.value;
        const age = e.target.age.value
        const addPlayer = {name, position, email, age};
        console.log(addPlayer);

        fetch('http://localhost:3000/players', {
            method : 'POST',
            headers : {
                'Content-Type' : 'application/json'
            },
            body : JSON.stringify(addPlayer)
        })
        .then(res => res.json())
        .then(data => {
            console.log('added data from input', data);
            const newPlayer = [...players, data];
            setPlayers(newPlayer);
            e.target.reset();
        })

    }
    return (
        <div>
            <h1 className=''>Hey Player!</h1>
            <div>
                <form onSubmit={handlePlayer}>
                    <input type="text" name='name' />
                    <br />
                    <br />
                    <input type="email" name='email'/>
                    <br />
                    <br />
                    <input type="text" name='position'/>
                    <br />
                    <br />
                    <input type="number" name='age' />
                    <br />
                    <br />
                    <input type="submit" value="Add Player" />
                </form>
            </div>
            <div className='identity'>
                {
                    players.map(player => 
                        <div key={player.id}>
                            <p>Name : {player.name} || Email : {player.email} ||     Position : {player.position} || Age : {player.age}</p>
                           
                        </div>
                    )
                }
            </div>
        </div>
    );
};

export default Player;