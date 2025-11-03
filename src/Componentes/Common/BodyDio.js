import styled ,{createGlobalStyle} from "styled-components"


const BodyDio=styled.div`
    //background-color:yellow;
    margin-top:5%;
    flex-grow:1;
    display:flex;
    flex-direction:row;
    align-items:start;
    justify-content:space-around;
`;
const Infos=styled.div`
    padding-left:80px;
    padding-bottom:20px;
    flex:${props=>props.flex?props.flex:"1"};
    
`;
const TituloPropio=styled.h1`
    margin-bottom:10px;
    color:#E4105D;
    font-weight:bold;
`;
const TituloSegundario=styled.h2`
    margin-bottom:10px;
    color:${props=>props.Cor?props.Cor:"#FFFFFF"};
    font-weight:bold;
`;




const TituloSegundario2=styled.h2`
    color:#FFFFFF;
    margin:0px;
    margin-left:5px;
    margin-bottom:${pros=>pros.bot?pros.bot:"2px"};
    font-weight:bold;
`;
const TextoDemostrativo=styled.p`
    font-size:${pros=>pros.Size?pros.Size:"12px"};
    margin-right:20px;
    margin-bottom:${pros=>pros.bot?pros.bot:"50px"};
    text-align:justify;
    color:#FFFFFF;
    
`;
const TextoDemostrativo2=styled.p`
    font-size:${pros=>pros.Size?pros.Size:"12px"};
    margin:0px;
    margin-top:${props=>props.top?props.top:"0px"};
    margin-left:10px;
    text-align:justify;
    color:#FFFFFF;
    
`;
const TextFromSubTitulo=styled(TextoDemostrativo)`
margin:10px;
margin-left:0;
`;

const FormularioGenerico=styled.form`
    margin-top:10px;
    //background-color:rebeccapurple;
    display:flex;
    flex-direction:column;
    
`;
const InputButtonForm=styled.input`
        width:120px;
        height:26px;
        margin:2px;
        margin-top:30px;
        border-radius:20px;
        background-color:#565656;
        color:#FFFFFF;
        
        background-color:#E4105D;
        border:2px solid #1E192C;
        outline:1px solid #E4105D;
        
        &:active{
            
            width:124px;
            height:30;
    }`;
const InputTextForm=styled.div`
    background-color:transparent;
    width:60%;
    height:20px;
    display:flex;
    flex-direction:row;
    position: relative;
    
    color:#FFFFFF;
    border:0px;
    border-bottom:2px solid #3b3450;
    margin-bottom:10px;
    &:hover{
        background-color:#2e254796;
        border:1px solid #3b3450;
        border-radius:20px;
        
        padding:0px 10px;
    }

   
`;
const InputMark=styled.input`
    background-color:transparent;
  
    flex:1;
    position: absolute;
    left:25px;
    color:#FFFFFF;
    border:0px;
     &:focus{
        border:none;
        outline:none;
        
        //background-color:yellowgreen;
    }
   
`;

const TextLink=styled.a`
    cursor: pointer;
    font-size:${props=>props.Size?props.Size:"12px"};
    color:${props=>props.Color||'#FFFFFF'};
    padding:10px;
    padding-left:0px;
    //background-color:black;
  

    &:hover{
    text-decoration: underline;
    text-decoration-color: ${props=>props.Color||'#FFFFFF'}; /* Define a cor do traço para azul */
    text-decoration-style:solid; /* Define o estilo como ondulado */
    text-underline-offset: 5px; 
        
    }
`;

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


export{GlobalStyled,Pagina,TextoDemostrativo2,TituloSegundario2,InputMark,TextLink,TextFromSubTitulo,InputTextForm,InputButtonForm,FormularioGenerico,BodyDio,Infos,TextoDemostrativo,TituloPropio,TituloSegundario}