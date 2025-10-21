function SeuNome({setNome}){

    return(
        <div>
            <p>Nome:</p>
            <input 
                type="text"    
                placeholder="Digite seu nome" 
                onChange={(e) => setNome(e.target.value)}  />
        </div>
    )
}

export default SeuNome;