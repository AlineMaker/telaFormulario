function CardQuestionFormulario({
  pergunta,
  corFundoPergunta,
  corPergunta,
  sizePergunta,
  numero,
  corNumero,
}) {
  return (
    <div
      className={`${corFundoPergunta} w-full h-[100px] p-10 flex flex-col items-start justify-center`}
    >
      <div className="flex flex-row gap-7">
        <div
          className={`${corNumero} bg-[#A2E289] ${sizePergunta} flex justify-start font-bold px-3`}
        >
          {numero}
        </div>

        <h2 className={`${corPergunta} ${sizePergunta} font-bold`}>
          {pergunta}
        </h2>
      </div>
    </div>
  );
}

export default CardQuestionFormulario;