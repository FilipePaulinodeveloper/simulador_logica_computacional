 
const { createApp, ref } = Vue

createApp({
setup() {
    const valorA = ref('')
    const valorB = ref('')
    const valorABinario = ref(0)
    const valorBBinario = ref(0)
    const conversoes = ref([])
    const resultadosLogicos = ref([])
    const tabelaVerdade = ref([])

    function converterParaBinario(numero) {
        return Number(numero).toString(2).padStart(4, "0")
    }

    function adicionar() {
        valorABinario.value = converterParaBinario(valorA.value)
        valorBBinario.value = converterParaBinario(valorB.value)

        conversoes.value.push({
            valorA: valorA.value,
            binA: valorABinario.value,
            valorB: valorB.value,
            binB: valorBBinario.value
        })              

        aplicarOperacoesLogicas()                
        AplicarTabelaVerdade()
    }

    function aplicarOperacoesLogicas(){
            const resultadoAND = valorA.value & valorB.value
            const resultadoOR = valorA.value | valorB.value
            const resultadoXOR = valorA.value ^ valorB.value
            const resultadoNOTA = (~valorA.value ) & 0b1111 
            const resultadoNOTB = (~valorB.value) & 0b1111 

            resultadosLogicos.value.push(
                { valorA: valorA.value, valorB: valorB.value, operacao: 'AND', decimal: resultadoAND, binario: converterParaBinario(resultadoAND) },
                { valorA: valorA.value, valorB: valorB.value, operacao: 'OR', decimal: resultadoOR, binario: converterParaBinario(resultadoOR) },
                { valorA: valorA.value, valorB: valorB.value, operacao: 'XOR', decimal: resultadoXOR, binario: converterParaBinario(resultadoXOR) },
                { valorA: valorA.value, valorB: valorB.value, operacao: 'NOT A', decimal: resultadoNOTA, binario: converterParaBinario(resultadoNOTA) },
                { valorA: valorA.value, valorB: valorB.value, operacao: 'NOT B', decimal: resultadoNOTB, binario: converterParaBinario(resultadoNOTB) }
            )                          
            
    }

    function AplicarTabelaVerdade(){
            
        for (let i = 0; i < valorABinario.value.length; i++) {
            const A = Number(valorABinario.value[i])
            const B = Number(valorBBinario.value[i])

            tabelaVerdade.value.push({
            valorA : valorA.value,
            valorB: valorB.value,
            valorBinarioA: A,
            valorBinarioB: B,
            valorAnd: A & B,
            valorOr: A | B,
            valorXor: A ^ B,
            valorNotA: A === 0 ? 1 : 0
            })
        }

        
    }

    return {
    valorA,
    valorB,
    conversoes,
    resultadosLogicos,
    tabelaVerdade,
    adicionar,            
    }
}
}).mount('#app')
     