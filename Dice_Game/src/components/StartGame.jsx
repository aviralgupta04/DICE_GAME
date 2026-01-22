import React from 'react'
import styled from "styled-components"
import { Button } from '../styled/Buton'
const StartGame = ({toggle}) => {
  return (
   <Container>
    
    <img 
    src="/images/dice.png" alt="Dice"
    />
    <div className='content'>
    <h1>DICE GAME</h1>
    <Button
    onClick={toggle}>PLAY NOW</Button>
    </div>
   </Container>
  )
}

export default StartGame;
const Container = styled.div`
    max-width:1180px;
    min-height: 100vh;
    display: flex;
    align-items: center;
    gap: 80px;
    margin: 0 auto;
    justify-content: center;
    .content {
        h1{
            font-size: 96px;
            white-space: nowrap;
        }
    }
`;
