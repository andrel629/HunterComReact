import styled from "styled-components"
import { BotaoGenerico,BotaoGenericoRed,TextGenericoHeader } from "../Componentes/Common/BotaoGenerico";
import { TopBar } from "../Componentes/Common/HeaderDio";
import Diologo from "../asserts/LogoH.png"
import Capa from "../asserts/Capa.png"
import { BodyDio, Infos,TextoDemostrativo,TituloSegundario,TituloPropio, } from "../Componentes/Common/BodyDio";
import { useNavigate } from "react-router-dom";

const HomeBory=styled.div`
    flex:1;
    height:100%;
    background-color:#1E192C;
`;
const BottonArea=styled.div`
    display:flex;
    
    align-items:center;
    margin-right:2%;
    padding:2px;
`;
const LogoHXH=styled.img`
width:63px;
height:25px;
padding-left:2%;
`;
const ImagemCapa=styled.img`
width:70%;
`;



   
   




export default function(){
    const navegar =useNavigate();

    return(
        
            <HomeBory>
           <TopBar>
            <LogoHXH src={Diologo} alt="Logo Dos caçadores"/>
            <BottonArea>
                <TextGenericoHeader>Home</TextGenericoHeader>
               <BotaoGenerico onClick={()=>{navegar('/Login')}} >Entrar</BotaoGenerico>
                <BotaoGenerico onClick={()=>{navegar('/Cadrasto')}}>Cadrastar</BotaoGenerico>
            </BottonArea>
           </TopBar>
           <BodyDio>
            <Infos>
                <TituloPropio>Venha ser um Hunter!</TituloPropio>
                <TituloSegundario>O seu futuro é ser um caçador!</TituloSegundario>
                <TextoDemostrativo>Venha fazer o teste para caçador da associação é descubra o seu talento para matar outras pessoas ou coisas que interfiram na paz do mundo.</TextoDemostrativo>
                <BotaoGenericoRed onClick={()=>{navegar('/Login')}}>Comece agora</BotaoGenericoRed>
            </Infos>
            <Infos>
                <ImagemCapa src={Capa} alt="Capa"/>
            </Infos>
           </BodyDio>
       </HomeBory>
       
       
    )
}