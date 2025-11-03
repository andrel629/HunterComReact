import styled from "styled-components"
import { BotaoGenerico,TextGenericoHeader } from "../Componentes/Common/BotaoGenerico";
import { TopBar } from "../Componentes/Common/HeaderDio";
import Diologo from "../asserts/LogoH.png"


import { BodyDio, Infos,TituloSegundario, FormularioGenerico, InputButtonForm, InputTextForm, TextFromSubTitulo, TextLink, InputMark } from "../Componentes/Common/BodyDio";
import { FaUser } from "react-icons/fa";
import { RiLockPasswordFill } from "react-icons/ri";
import { useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import {  useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import z from "zod";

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
 
const esquema=z.object({
    Login:z.email(),
    senha:z.string().regex(/[a-z]/).regex(/[A-Z]/).regex(/[0-9]/)
})

export default function(){
    const navegar= useNavigate();
    const [Login,setLogin]=useState("");
    const [Senha,setSenha]=useState("");
    


    const {register,handleSubmit}=useForm({
        resolver:zodResolver(esquema),
    })

    function minhaFuncaoSubmit(data){
        console.log(data)
    }


    return(
       <HomeBory>
           <TopBar>
            <LogoHXH src={Diologo} alt="Logo Dos caçadores"/>
            <BottonArea>
                <TextGenericoHeader>Login</TextGenericoHeader>
               <BotaoGenerico onClick={()=>{navegar('/')}}>Homi</BotaoGenerico>
                <BotaoGenerico onClick={()=>{navegar('/Cadrasto')}}>Cadrastar</BotaoGenerico>
            </BottonArea>
           </TopBar>
           <BodyDio>
            <Infos>
                <TituloSegundario>
                    O local certo para você testar seus limites e desenvolver uma tecnica absolutamente util (ou não) utilizando o nem.
                </TituloSegundario>
            </Infos>
            <Infos>
                <TituloSegundario>Faça seu cadastro</TituloSegundario>
                <TextFromSubTitulo>Faça seu logine e marke the charge.</TextFromSubTitulo>


                <FormularioGenerico onSubmit={handleSubmit(minhaFuncaoSubmit)}>
                    <InputTextForm >
                    <FaUser style={{color:"#E4105D",position:"absolute",width:"12px",left:"2px"}}/><InputMark  {...register("Login")} value={Login} onChange={e=>setLogin(e.target.value)} type="text" placeholder="Login"/>
                    </InputTextForm>
                    <InputTextForm >
                    <RiLockPasswordFill style={{color:"#E4105D",position:"absolute",width:"14px",left:"2px"}}/><InputMark {...register("senha")} value={Senha} secure  onChange={e=>setSenha(e.target.value)} type="password" placeholder="senha"/>
                    </InputTextForm>
                    <InputButtonForm  type="submit" Value="Entrar"/>
                </FormularioGenerico>


                <div style={{display:"flex",justifyContent:"space-between",width:"60%"}}>
                    <TextLink Color="#E5E044">Esqueci minha senha</TextLink>
                    <TextLink href="/" Color="#23DD7A">Criar conta</TextLink>
                </div>
            </Infos>
           </BodyDio>
       </HomeBory>
    )
}