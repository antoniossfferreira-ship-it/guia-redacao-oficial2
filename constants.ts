
import { Topic, QuizQuestion } from './types';

export const GUIDE_TOPICS: Topic[] = [
  {
    id: 'definicao',
    title: '1. O que é Redação Oficial?',
    description: 'Definição, importância e princípios fundamentais conforme o Manual da Presidência.',
    content: `**Definição:**
"A forma como o poder público redige comunicações e atos normativos, garantindo clareza, objetividade e uniformidade. Utiliza a norma culta, e segue princípios como impessoalidade, formalidade e padronização." (Manual da Presidência da República).

**Importância:**
*   Facilita o acesso à informação pelo cidadão.
*   Garante clareza e precisão nas comunicações.
*   Padroniza procedimentos e documentos.
*   Fortalece a imagem institucional.

**Princípios Fundamentais:**
1.  **Clareza:** Frases simples e diretas, sem ambiguidades. Leitura imediata.
2.  **Concisão:** Eliminar redundâncias e palavras inúteis. Transmitir o máximo de informação com o mínimo de palavras.
3.  **Impessoalidade:** Foco no interesse público. O texto fala em nome do serviço público, não da pessoa.
4.  **Coesão e Coerência:** Ideias organizadas logicamente; elementos textuais entrelaçados.
5.  **Formalidade e Civilidade:** Tom respeitoso, técnico e polidez (Uso correto dos pronomes de tratamento).`,
    iconName: 'BookOpen'
  },
  {
    id: 'normas_gerais',
    title: '2. Normas Gerais e Formatação',
    description: 'Regras de fonte, pronomes de tratamento e endereçamento.',
    content: `**Formatação Básica:**
*   **Fonte:** Times New Roman.
*   **Tamanho:** 12 para o texto geral, 11 para citações, 10 para notas de rodapé.
*   **Paginação:** Obrigatória a partir da segunda página.

**Pronomes de Tratamento:**
*   Referem-se à segunda pessoa (com quem se fala), mas a **concordância é feita na 3ª pessoa**.
    *   *Ex:* "Vossa Senhoria **nomeará** o substituto."
*   **Gênero:** O adjetivo concorda com o sexo da pessoa.
    *   *Ex:* "Vossa Excelência está **atarefada**" (se for mulher).

**Proibições (Termos em Desuso):**
*   ❌ Não usar "Ilustríssimo".
*   ❌ Não usar "Digníssimo".
*   ❌ "Doutor(a)" apenas para quem possui título acadêmico de doutorado.

**Endereçamento Interno:**
Em comunicação interna, identificar o destinatário pelo **CARGO**, não pelo nome (salvo para desambiguação).`,
    iconName: 'Layout'
  },
  {
    id: 'hifen_siglas',
    title: '3. Hífen, Siglas e Acrônimos',
    description: 'Regras práticas de ortografia e hifenização.',
    content: `**Uso do Hífen (Regras Rápidas):**

1.  **Letras Diferentes → JUNTA**
    *   *Ex:* Semicírculo, neoliberalismo, extraoficial, superintendente.
2.  **Letras Iguais → SEPARA**
    *   *Ex:* Anti-inflamatório, sub-bibliotecário, arqui-inimigo.
3.  **Prefixo + H → USA HÍFEN**
    *   *Ex:* Pré-história, anti-higiênico, sub-hepático.
4.  **Vogal + R ou S → DOBRA a consoante (Junta)**
    *   *Ex:* Antissocial, ultrassom, minissaia, contrarregra.
5.  **Prefixo termina em Consoante + Palavra começa em Consoante Diferente → JUNTA**
    *   *Ex:* Hipermercado, intermunicipal.

**Siglas e Acrônimos:**
*   **Até 3 letras:** Todas maiúsculas (PM, SSP, ANP).
*   **Acrônimos (pronunciáveis) com 4+ letras:** Apenas a inicial maiúscula (Denatran, Otan).
*   **Siglas impronunciáveis:** Todas maiúsculas (BNDES, CNBB, INSS).
*   **Regra Geral:** Na primeira ocorrência, escrever por extenso + travessão + sigla.
    *   *Ex:* Secretaria de Segurança Pública – SSP.`,
    example: "Correto: 'O setor de ultrassonografia...' (Dobra o S)\nErrado: 'O setor de ultra-sonografia...'",
    iconName: 'Type'
  },
  {
    id: 'tipos_documentos',
    title: '4. Tipos de Documentos',
    description: 'Estrutura de Memorando, Ofício e Circular.',
    content: `**1. Memorando**
*   **Finalidade:** Comunicação **interna** entre unidades de um mesmo órgão.
*   **Característica:** Agilidade e simplicidade.
*   **Estrutura:** Título (Memorando nº ___/ano/sigla), Destinatário (Cargo), Assunto, Vocativo, Texto, Assinatura.

**2. Ofício**
*   **Finalidade:** Comunicação **externa** (com outros órgãos ou particulares) ou interna solene.
*   **Estrutura Similar:** Título (Ofício nº...), Endereçamento completo, Assunto, Vocativo ("Senhor + Cargo"), Texto, Fecho ("Atenciosamente" ou "Respeitosamente").

**3. Circular**
*   **Finalidade:** Documento enviado a **vários destinatários simultaneamente** com o mesmo texto.
*   **Título:** Circular nº ___/ano/sigla.

**4. E-mail Oficial**
*   Deve ter clareza no campo "Assunto".
*   Evitar informalidades, emojis e fundos coloridos.
*   Valor documental se houver certificação digital.`,
    iconName: 'FileText'
  },
  {
    id: 'erros_reescrita',
    title: '5. Erros e Reescrita (Antes e Depois)',
    description: 'Exemplos práticos de correções do dia a dia.',
    content: `**Checklist de Erros Comuns:**
*   ❌ Expressões ultrapassadas ("Venho por meio deste", "Aproveito o ensejo").
*   ❌ Uso de "O mesmo" para retomar pessoas (Use pronomes ou o cargo).
*   ❌ Gerundismo e falta de objetividade.

**Exemplos de Reescrita:**

**Exemplo 1: Falta de Objetividade**
*   ❌ *Antes:* "Venho comunicar que o servidor não entregou o relatório porque está de licença."
*   ✅ *Depois:* "**Comunica-se** que o relatório não foi entregue em razão do afastamento temporário do responsável."

**Exemplo 2: Expressões Desnecessárias**
*   ❌ *Antes:* "Aproveito o ensejo para solicitar a entrega do material para este setor."
*   ✅ *Depois:* "**Solicita-se** o envio do material para este setor."

**Exemplo 3: Uso de "O mesmo"**
*   ❌ *Antes:* "O mesmo encaminhou o documento solicitado."
*   ✅ *Depois:* "**O servidor** encaminhou o documento solicitado."`,
    iconName: 'AlertTriangle'
  }
];

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 1,
    question: "Qual a grafia correta para a junção de 'Anti' + 'Social' segundo as regras atuais?",
    options: ["Anti-social", "Antisocial", "Antissocial", "Anti social"],
    correctAnswer: 2,
    explanation: "Regra: Se o prefixo termina em vogal e a palavra começa com R ou S, dobra-se a consoante e junta-se a palavra (Antissocial, Minissaia)."
  },
  {
    id: 2,
    question: "Sobre a identificação do destinatário em comunicações INTERNAS (Memorando), deve-se usar:",
    options: ["O nome completo", "O apelido", "O cargo", "Ilustríssimo Senhor"],
    correctAnswer: 2,
    explanation: "Em comunicação interna, identifica-se o destinatário pelo CARGO (Ex: Ao Senhor Chefe do Departamento). Não é necessário o nome."
  },
  {
    id: 3,
    question: "Analise a frase: 'Aproveito o ensejo para solicitar...'. Qual é o problema dela?",
    options: [
      "Está correta e formal.",
      "Usa expressão ultrapassada e redundante.",
      "Falta concordância verbal.",
      "Deveria usar 'Venho por meio deste'."
    ],
    correctAnswer: 1,
    explanation: "Expressões como 'Aproveito o ensejo' ou 'Venho por meio deste' são dispensáveis e devem ser evitadas pela concisão. Use direto: 'Solicita-se...'."
  },
  {
    id: 4,
    question: "Qual regra se aplica à palavra 'Anti-inflamatório'?",
    options: [
      "Letras diferentes juntam.",
      "Letras iguais separam (usa hífen).",
      "Prefixo terminado em vogal dobra a consoante.",
      "Não se usa mais hífen em nenhum caso."
    ],
    correctAnswer: 1,
    explanation: "Regra dos iguais: Letras iguais SEPARA com hífen (Anti-inflamatório, Micro-ondas, Arqui-inimigo)."
  },
  {
    id: 5,
    question: "Qual a forma correta de escrever a sigla para 'Departamento Nacional de Trânsito'?",
    options: ["DENATRAN", "Denatran", "DeNaTran", "D.N.T."],
    correctAnswer: 1,
    explanation: "Siglas/Acrônimos com 4 letras ou mais que formam uma palavra pronunciável têm apenas a inicial maiúscula (Denatran, Otan, Anvisa)."
  }
];
