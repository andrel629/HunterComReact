import styled from "styled-components";
import { InputMark, InputTextForm } from "./BodyDio";


const BotaoGenerico=styled.button`
    width:120px;
    height:26px;
    margin:2px;
    border-radius:20px;
    border-width:0;
    background-color:#565656;
    color:#FFFFFF;
    
    &:active{
        background-color:#353333;
        width:124px;
        height:30;
    }

`;
const LopaBoton =styled(BotaoGenerico)`

width:64px;
border-radius:20px 0px 0px 20px;
margin-left:10px;
margin-right:0px;
`;
const InputLopa =styled.input`
    width:240px;
    height:25px;
    border-radius:0px 20px 20px 0px;
    background-color:#565656;
    color:#FFFFFF;
    border:0px;
    &:focus{
        border:0px;
        outline:0px;
    }
    `;

const TextGenericoHeader=styled.p`
    margin-right:5px;
    margin-left:5px;
    color:#FFFFFF;
`;
const BotaoGenericoRed=styled(BotaoGenerico)`
    background-color:#E4105D;
    border:2px solid #1E192C;
    outline:1px solid #E4105D;
   
`;



const ImagenUser=styled.img`
cursor: pointer;
position: absolute;
left:-20px;
width:35px;
height:35px;
border-radius:50%;
border:3px solid #fff;

margin-top:2px;
`;
const ImagenCaracter=styled.img`

margin-top:12px;
width:35px;
height:35px;
border-radius:50%;
border:3px solid #fff;

margin-top:2px;
`;


export{InputLopa,LopaBoton,ImagenCaracter,ImagenUser,BotaoGenerico,TextGenericoHeader,BotaoGenericoRed};