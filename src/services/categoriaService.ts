import type { Categoria } from "../types/categoria";
import { api } from "./api";

const CategoriaService = {
    async listar(){
        const resposta = await api.get<Categoria[]>('categorias');
        return resposta.data;
    }
}

export default CategoriaService;