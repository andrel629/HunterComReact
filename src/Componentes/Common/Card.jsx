import styled from "styled-components";
    
const CardBory=styled.div`
    width:80%;
    margin-top:25px;
    height:35vh;
    display:flex;
    flex-direction:column;
    background-color:#3B4651;
`;

const ImagenCard=styled.img`
flex:1;
width:100%;
height:50%;
 
`;
const Conteudo=styled.div`
flex:1;
display:flex;
flex-direction:column;
`;
const UserRotuloCArd=styled.div`
display:flex;
margin-top:4px;
margin-left:5px;
flex-direction:${props=>props.Flex?props.Flex:"row"};
justify-content:start;
align-content:start;
`

export {UserRotuloCArd,CardBory,ImagenCard,Conteudo}


