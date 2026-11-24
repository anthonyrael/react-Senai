export type Usuario = {
    id: number;
    nome: string;
    email: string;
}

export type RespostaLogin = 
{acessToken: string; 
 user: Usuario;   
}