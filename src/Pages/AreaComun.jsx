import styled from "styled-components"
import { ImagenCaracter,ImagenUser,InputLopa,LopaBoton,TextGenericoHeader } from "../Componentes/Common/BotaoGenerico";
import { TopBar } from "../Componentes/Common/HeaderDio";
import Diologo from "../asserts/LogoH.png"
import Usurario from "../asserts/User.png"
import Trup from "../asserts/TrupFantasma.jpg"
import { BodyDio, Infos,TituloSegundario, TextLink, TituloSegundario2, TextoDemostrativo2 } from "../Componentes/Common/BodyDio";
import { RiArrowDropDownLine } from "react-icons/ri";
import { CardBory, Conteudo, ImagenCard, UserRotuloCArd } from "../Componentes/Common/Card";
import { CiSearch } from "react-icons/ci";


const HomeBory=styled.div`
    flex:1;
    height:100%;
    background-color:#1E192C;
`;
const BottonArea=styled.div`
    display:flex;
    //background-color:red;
    align-items:center;
    margin-right:2%;
    padding:2px;
    width:60%;
`;
const LogoHXH=styled.img`
width:63px;
height:25px;
padding-left:2%;
`;
const UserRotulo=styled.div`
    //background-color:yellow;
    //justify-content:center;
    //align-content:center;
    position:relative;
    width:6%;
    height:100%;
    margin-right:10px;
`;



export default function(){


    return(
       <HomeBory>
           <TopBar>
            <BottonArea>
                <LogoHXH src={Diologo} alt="Logo Dos caçadores"/>
                <LopaBoton>
                    <CiSearch/>
                </LopaBoton>
                <InputLopa type="text" placeholder="Buscar" />

                <TextGenericoHeader>Caçadores</TextGenericoHeader>
                 <TextGenericoHeader>Noticias</TextGenericoHeader>
            </BottonArea>
            <UserRotulo>
                <ImagenUser src={Usurario}/>
                <RiArrowDropDownLine  style={{color:"#FFF",position:"absolute",width:"40px",height:"40px",left:"20px",top:"5px"}}/>
            </UserRotulo>
           </TopBar>
           <BodyDio>
                <Infos flex="2">
                    <TituloSegundario>feed</TituloSegundario>
                    <CardBory>
                        <ImagenCard src={Trup} alt="A trup"/>
                        <Conteudo>
                            <UserRotuloCArd>
                            <ImagenCaracter src={Usurario}/>
                                <UserRotuloCArd Flex="column">
                                    <TituloSegundario2>The Baby</TituloSegundario2>
                                    <TextoDemostrativo2 Size="10px">Há 8 minutos</TextoDemostrativo2>
                                </UserRotuloCArd>
                            </UserRotuloCArd>
                            <UserRotuloCArd Flex="column" >
                                <TituloSegundario2>A estrategia que venceu o Hisoka</TituloSegundario2>
                                <TextoDemostrativo2 Size="100%"top="2px">Como a estrategia foi capaz de bater de frente com um dos melhores nem da atualidade... <TextLink Size="120%">Ver Mais</TextLink></TextoDemostrativo2>
                                <TextoDemostrativo2 Size="100%"top="5px">#Hisoka #TrupeFantasma</TextoDemostrativo2>
                                <TextoDemostrativo2 Size="150%" top="8px" >8</TextoDemostrativo2>
                            </UserRotuloCArd>
                        </Conteudo>
                    </CardBory>
                    <CardBory>
                        <ImagenCard src={Trup} alt="A trup"/>
                        <Conteudo>
                            <UserRotuloCArd>
                            <ImagenCaracter src={Usurario}/>
                                <UserRotuloCArd Flex="column">
                                    <TituloSegundario2>The Baby</TituloSegundario2>
                                    <TextoDemostrativo2 Size="10px">Há 8 minutos</TextoDemostrativo2>
                                </UserRotuloCArd>
                            </UserRotuloCArd>
                            <UserRotuloCArd Flex="column" >
                                <TituloSegundario2>A estrategia que venceu o Hisoka</TituloSegundario2>
                                <TextoDemostrativo2 Size="100%"top="2px">Como a estrategia foi capaz de bater de frente com um dos melhores nem da atualidade... <TextLink Size="120%">Ver Mais</TextLink></TextoDemostrativo2>
                                <TextoDemostrativo2 Size="100%"top="5px">#Hisoka #TrupeFantasma</TextoDemostrativo2>
                                <TextoDemostrativo2 Size="150%" top="8px" >8</TextoDemostrativo2>
                            </UserRotuloCArd>
                        </Conteudo>
                    </CardBory>
                </Infos>
                <Infos Color="blue">
                    <UserRotuloCArd Flex="Column">
                        <TituloSegundario2 bot="40px"># RANKING 5 TOP DA SEMANA</TituloSegundario2>
                                <UserRotuloCArd >
                                    <ImagenCaracter src={Usurario}/>
                                    <UserRotuloCArd Flex="column">
                                        <TituloSegundario2>The Baby</TituloSegundario2>
                                        <TextoDemostrativo2 Size="10px">{parseInt(Math.random()*100)} Mortos</TextoDemostrativo2>
                                    </UserRotuloCArd>
                                
                                </UserRotuloCArd>
                                <UserRotuloCArd >
                                    <ImagenCaracter src={Usurario}/>
                                    <UserRotuloCArd Flex="column">
                                        <TituloSegundario2>The Baby</TituloSegundario2>
                                        <TextoDemostrativo2 Size="10px">{parseInt(Math.random()*100)} Mortos</TextoDemostrativo2>
                                    </UserRotuloCArd>
                                
                                </UserRotuloCArd>
                                <UserRotuloCArd >
                                    <ImagenCaracter src={Usurario}/>
                                    <UserRotuloCArd Flex="column">
                                        <TituloSegundario2>The Baby</TituloSegundario2>
                                        <TextoDemostrativo2 Size="10px">{parseInt(Math.random()*100)} Mortos</TextoDemostrativo2>
                                    </UserRotuloCArd>
                                
                                </UserRotuloCArd>
                                <UserRotuloCArd >
                                    <ImagenCaracter src={Usurario}/>
                                    <UserRotuloCArd Flex="column">
                                        <TituloSegundario2>The Baby</TituloSegundario2>
                                        <TextoDemostrativo2 Size="10px">{parseInt(Math.random()*100)} Mortos</TextoDemostrativo2>
                                    </UserRotuloCArd>
                                
                                </UserRotuloCArd>
                                <UserRotuloCArd >
                                    <ImagenCaracter src={Usurario}/>
                                    <UserRotuloCArd Flex="column">
                                        <TituloSegundario2>The Baby</TituloSegundario2>
                                        <TextoDemostrativo2 Size="10px">{parseInt(Math.random()*100)} Mortos</TextoDemostrativo2>
                                    </UserRotuloCArd>
                                
                                </UserRotuloCArd>
                    </UserRotuloCArd>
                </Infos>
           </BodyDio>
       </HomeBory>
    )
}