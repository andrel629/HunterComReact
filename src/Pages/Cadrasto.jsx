import styled from "styled-components"
import { BotaoGenerico,TextGenericoHeader } from "../Componentes/Common/BotaoGenerico";
import { TopBar } from "../Componentes/Common/HeaderDio";
import Diologo from "../asserts/LogoH.png"


import { BodyDio, Infos,TituloSegundario, FormularioGenerico, InputButtonForm, InputTextForm, TextFromSubTitulo, TextLink, InputMark, TextoDemostrativo } from "../Componentes/Common/BodyDio";

import { FaUser } from "react-icons/fa";
import { RiLockPasswordFill } from "react-icons/ri";
import { MdEmail } from "react-icons/md";
import { useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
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
    Email:z.email(),
    Name:z.string(),
    senha:z.string().regex(/[a-z]/).regex(/[A-Z]/).regex(/[0-9]/)
})

export default function(){
 const navegar=useNavigate();

 const {register,handleSubmit}=useForm({
    resolver:zodResolver(esquema)
 })

  function minhaFuncaoSubmit(data){
        console.log(data)
    }

    return(
       <HomeBory>
           <TopBar>
            <LogoHXH src={Diologo} alt="Logo Dos caçadores"/>
            <BottonArea>
                <TextGenericoHeader>Cadrasto</TextGenericoHeader>
               <BotaoGenerico onClick={()=>navegar('/')}>Homi</BotaoGenerico>
                <BotaoGenerico onClick={()=>navegar('/Login')}>Login</BotaoGenerico>
            </BottonArea>
           </TopBar>
           <BodyDio>
            <Infos>
                <TituloSegundario>
                    O local certo para você testar seus limites e desenvolver uma tecnica absolutamente util (ou não) utilizando o nem.
                </TituloSegundario>
            </Infos>
            <Infos>
                <TituloSegundario>Comece agora grátis</TituloSegundario>
                <TextFromSubTitulo>Crie sua conta e make the change.</TextFromSubTitulo>
                <FormularioGenerico onSubmit={handleSubmit(minhaFuncaoSubmit())} >
                    <InputTextForm >
                    <FaUser style={{color:"#E4105D",position:"absolute",width:"12px",left:"2px"}}/>
                    <InputMark type="text" placeholder="Nome Completo" {...register("Name")}/>
                    </InputTextForm>
                    
                    <InputTextForm >
                    <MdEmail style={{color:"#E4105D",position:"absolute",width:"14px",left:"2px"}}/>
                    <InputMark type="text" placeholder="E-mail" {...register("Email")}/>
                    </InputTextForm>
                    <InputTextForm >
                    <RiLockPasswordFill style={{color:"#E4105D",position:"absolute",width:"14px",left:"2px"}}/>
                    <InputMark type="text" placeholder="senha" {...register("senha")}/>
                    </InputTextForm>

                    <InputButtonForm type="submit" Value="Entrar"/>
                    
                </FormularioGenerico>
                <div style={{display:"flex",justifyContent:"space-between",width:"60%"}}>
                <TextoDemostrativo Size="10px">
                    Ao clicar em "criar minha conta grátis", declaro que aceito as Políticas de Privacidade e os Termos de Uso da DIO.
                Já tenho conta. <TextLink href="/Login" Size="10px" Color="#23DD7A">Fazer login</TextLink>
                </TextoDemostrativo>
                  </div>
            </Infos>
           </BodyDio>
       </HomeBory>
    )
}