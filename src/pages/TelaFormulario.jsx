
//import Button from "../components/Button";
import CardQuestionFormulario from "../components/CardQuestionFormulario";
//import CardTextFormulario from "../components/CardTextFormulario";
//import { useNavigate } from "react-router-dom";

function TelaFormulario() {
 // const navigate = useNavigate();

  return (

 

    // <div className=" bg-black-500  p-10 py-3 px-2 gap-8 flex flex-col h-screen  sm:py-4 md:py-5 shadow-md">
    //   <CardTextFormulario
    //     titulo="Socialização"
    //     corFundoTitulo="bg-[#A2E289]"
    //     corTitulo="text-black"
    //   />

      <CardQuestionFormulario
        numero="1"
        CorNumero="bg-[#A2E289]"
        pergunta="Observa uma pessoa movimentando - se em seu campo visual. "
        corFundoPergunta="bg-[#F9F9F9]"
        corPergunta="text-black"
        sizePergunta="text-lg"
      />

      //<Button>Adicionar paciente</Button>
    //</div>
  );
}

export default TelaFormulario;