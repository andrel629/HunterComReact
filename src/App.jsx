
import styled, { createGlobalStyle } from 'styled-components'

import { Outlet } from 'react-router-dom';


const GlobalStyled = createGlobalStyle`
  body,html{
     font-family: "Robot", sans-serif;
    padding:0px;
    margin:0px;
  }
  
`;


const Pagina=styled.div`

  width:100%;
  height:100vh;
  //background-color:pink;  
  display:flex;
  flex-direction:row;
`;




function App() {

  return (
    <>
      <GlobalStyled/>
    <Pagina>
      <Outlet/>
   </Pagina>
    </>
  )
}

export default App
